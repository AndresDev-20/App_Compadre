'use client'
import { useEffect, useRef } from 'react'
import { sinMovimiento } from './efectos'

const azar = (a, b) => a + Math.random() * (b - a)
const TONOS = ['#c9b0ff', '#8b5cff', '#7ea2ff', '#e9e1ff', '#4d7cff']

const corazon = (c, s) => {
  c.beginPath()
  c.moveTo(0, s * 0.8)
  c.bezierCurveTo(-s * 1.5, -s * 0.2, -s * 0.8, -s * 1.1, 0, -s * 0.4)
  c.bezierCurveTo(s * 0.8, -s * 1.1, s * 1.5, -s * 0.2, 0, s * 0.8)
  c.fill()
}

// Estrellas y estrellas fugaces detrás; corazones por delante
const Cielo = () => {
  const fondo = useRef(null)
  const frente = useRef(null)

  useEffect(() => {
    const quieto = sinMovimiento()
    const cf = fondo.current.getContext('2d')
    const cd = frente.current.getContext('2d')
    let w, h, estrellas, flotan, fugaz = null, chispas = [], raf, previo = 0, proxima = 2500

    const pintar = (t, dt) => {
      cf.clearRect(0, 0, w, h)
      const sc = window.scrollY
      for (const e of estrellas) {
        const y = (((e.y * h - sc * e.p) % h) + h) % h
        cf.fillStyle = e.t
        cf.globalAlpha = quieto ? 0.6 : 0.25 + 0.6 * Math.abs(Math.sin(e.f + t * 0.001 * e.v))
        cf.beginPath()
        cf.arc(e.x * w, y, e.r, 0, 6.3)
        cf.fill()
      }
      if (quieto) return
      for (const f of flotan) {
        f.y -= f.v * dt
        f.g += dt * f.q
        if (f.y < -30) { f.y = h + 30; f.x = azar(0, w) }
        cf.save()
        cf.globalAlpha = f.o
        cf.fillStyle = f.t
        cf.translate(f.x + Math.sin(f.g) * 24, f.y)
        cf.rotate(Math.sin(f.g * 0.8) * 0.5)
        corazon(cf, f.s)
        cf.restore()
      }
      if (!fugaz && t > proxima) fugaz = { x: azar(w * 0.3, w), y: azar(0, h * 0.35), k: 0 }
      if (fugaz) {
        fugaz.k += dt * 1.3
        const x = fugaz.x - fugaz.k * 320, y = fugaz.y + fugaz.k * 150
        const g = cf.createLinearGradient(x, y, x + 110, y - 52)
        g.addColorStop(0, '#fff')
        g.addColorStop(1, 'rgba(160,170,255,0)')
        cf.globalAlpha = Math.sin(Math.min(1, fugaz.k) * Math.PI)
        cf.strokeStyle = g
        cf.lineWidth = 2
        cf.beginPath()
        cf.moveTo(x, y)
        cf.lineTo(x + 110, y - 52)
        cf.stroke()
        if (fugaz.k >= 1) { fugaz = null; proxima = t + azar(4000, 9000) }
      }
      cf.globalAlpha = 1
    }

    const pintarFrente = (dt) => {
      if (!chispas.length) return
      cd.clearRect(0, 0, w, h)
      chispas = chispas.filter(c => (c.vida -= dt) > 0)
      for (const c of chispas) {
        c.vx *= 1 - dt * 1.2
        c.vy += 150 * dt - c.vy * dt * 0.9
        c.x += c.vx * dt
        c.y += c.vy * dt
        c.a += c.va * dt
        cd.save()
        cd.globalAlpha = Math.min(1, c.vida)
        cd.fillStyle = c.t
        cd.translate(c.x, c.y)
        cd.rotate(c.a)
        corazon(cd, c.s)
        cd.restore()
      }
    }

    const medir = () => {
      const cambia = window.innerWidth !== w
      w = window.innerWidth
      h = window.innerHeight
      const dpr = Math.min(2, window.devicePixelRatio || 1)
      for (const cv of [fondo.current, frente.current]) {
        cv.width = w * dpr
        cv.height = h * dpr
        cv.getContext('2d').setTransform(dpr, 0, 0, dpr, 0, 0)
      }
      if (cambia) estrellas = Array.from({ length: Math.min(200, Math.round(w * h / 4200)) }, () => ({
        x: Math.random(), y: Math.random(), r: azar(0.4, 1.7), f: azar(0, 6.3), v: azar(0.5, 1.8), p: azar(0.02, 0.12), t: Math.random() < 0.3 ? '#b9c8ff' : '#f6f1ff',
      }))
      if (cambia) flotan = Array.from({ length: w < 600 ? 13 : 26 }, () => ({
        x: azar(0, w), y: azar(0, h), s: azar(4, 11), v: azar(12, 34), g: azar(0, 6.3), q: azar(0.5, 1.1), o: azar(0.25, 0.6), t: TONOS[Math.floor(azar(0, 5))],
      }))
      if (quieto) pintar(0, 0)
    }

    const ciclo = (t) => {
      const dt = Math.min(0.1, (t - previo) / 1000)
      previo = t
      pintar(t, dt)
      pintarFrente(dt)
      raf = requestAnimationFrame(ciclo)
    }

    const saltar = ({ detail: { x, y, cantidad } }) => {
      if (quieto) return
      for (let i = 0; i < cantidad; i++) {
        const a = azar(0, 6.3), v = azar(80, 420)
        chispas.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 120, a: azar(-0.5, 0.5), va: azar(-2, 2), s: azar(5, 13), t: TONOS[Math.floor(azar(0, 5))], vida: azar(1.2, 2.6) })
      }
      if (chispas.length > 400) chispas.splice(0, chispas.length - 400)
    }

    const toque = (e) => saltar({ detail: { x: e.clientX, y: e.clientY, cantidad: 6 } })

    medir()
    window.addEventListener('pointerdown', toque)
    window.addEventListener('resize', medir)
    window.addEventListener('corazones', saltar)
    if (!quieto) raf = requestAnimationFrame(ciclo)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointerdown', toque)
      window.removeEventListener('resize', medir)
      window.removeEventListener('corazones', saltar)
    }
  }, [])

  return (
    <>
      <canvas ref={fondo} className="cielo" aria-hidden="true" />
      <canvas ref={frente} className="cielo cielo--frente" aria-hidden="true" />
    </>
  )
}

export default Cielo
