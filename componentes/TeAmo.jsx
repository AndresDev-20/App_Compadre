'use client'
import { useEffect, useRef } from 'react'
import { teAmo } from '@/historia'
import { nota, sinMovimiento } from './efectos'
import Aparece from './Aparece'

const TONOS = ['#f6f1ff', '#c9b0ff', '#a47bff', '#8fb0ff', '#6b93ff']

// Dibuja la palabra (o el corazón) en un lienzo escondido y saca los puntos donde va cada estrellita
const puntosDe = (palabra, w, h, letra, cantidad) => {
  const l = document.createElement('canvas')
  l.width = w
  l.height = h
  const c = l.getContext('2d', { willReadFrequently: true })
  c.translate(w / 2, h / 2)
  if (palabra === '♥') {
    const s = Math.min(w, h * 1.05) / 38
    c.beginPath()
    for (let a = 0; a < 6.3; a += 0.05) c.lineTo(16 * Math.sin(a) ** 3 * s, -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) * s)
    c.fill()
  } else {
    const filas = palabra.split('|')
    c.font = `700 100px ${letra}`
    const t = Math.min(190, 100 * w * 0.94 / Math.max(...filas.map(f => c.measureText(f).width)), h * 0.8 / filas.length)
    c.font = `700 ${t}px ${letra}`
    c.textAlign = 'center'
    c.textBaseline = 'middle'
    filas.forEach((f, i) => c.fillText(f, 0, (i - (filas.length - 1) / 2) * t * 1.02))
  }
  const px = c.getImageData(0, 0, w, h).data
  const todos = []
  for (let y = 0; y < h; y += 2) for (let x = 0; x < w; x += 2) if (px[(y * w + x) * 4 + 3] > 130) todos.push([x, y])
  return Array.from({ length: cantidad }, () => todos[Math.floor(Math.random() * todos.length)])
}

const TeAmo = () => {
  const lienzo = useRef(null)
  const siguiente = useRef(() => {})

  useEffect(() => {
    const cv = lienzo.current
    const c = cv.getContext('2d')
    const quieto = sinMovimiento()
    const letra = getComputedStyle(document.documentElement).getPropertyValue('--f-titulo')
    let w = 0, h = 0, puntos = [], cual = 0, raf, visible = false, previo = 0, cambio = 0, vivo = true

    const formar = () => {
      puntosDe(teAmo.palabras[cual], w, h, letra, puntos.length).forEach(([x, y], i) => { puntos[i].dx = x; puntos[i].dy = y })
      cambio = performance.now()
      cv.setAttribute('aria-label', teAmo.palabras[cual].replace('|', ' ').replace('♥', 'Un corazón'))
    }
    const pintar = (t, dt) => {
      c.clearRect(0, 0, w, h)
      for (const p of puntos) {
        if (quieto) { p.x = p.dx; p.y = p.dy } else {
          p.vx += (p.dx - p.x) * p.k * dt
          p.vy += (p.dy - p.y) * p.k * dt
          const f = Math.exp(-5.5 * dt)
          p.vx *= f
          p.vy *= f
          p.x += p.vx * dt
          p.y += p.vy * dt
        }
        c.globalAlpha = 0.65 + 0.35 * Math.sin(t * 0.003 + p.k)
        c.fillStyle = p.t
        const s = p.s
        c.beginPath()
        c.moveTo(p.x, p.y + s)
        c.bezierCurveTo(p.x - s * 2, p.y - s * 0.4, p.x - s, p.y - s * 1.5, p.x, p.y - s * 0.5)
        c.bezierCurveTo(p.x + s, p.y - s * 1.5, p.x + s * 2, p.y - s * 0.4, p.x, p.y + s)
        c.fill()
      }
      c.globalAlpha = 1
    }
    const ciclo = (t) => {
      const dt = Math.min(0.04, (t - previo) / 1000)
      previo = t
      if (t - cambio > 4600) { cual = (cual + 1) % teAmo.palabras.length; formar() }
      pintar(t, dt)
      if (visible) raf = requestAnimationFrame(ciclo)
    }
    const medir = () => {
      if (cv.clientWidth === w) return
      w = cv.clientWidth
      h = cv.clientHeight
      const dpr = Math.min(2, devicePixelRatio || 1)
      cv.width = w * dpr
      cv.height = h * dpr
      c.setTransform(dpr, 0, 0, dpr, 0, 0)
      puntos = Array.from({ length: w < 500 ? 950 : 1700 }, (_, i) => ({ x: Math.random() * w, y: Math.random() * h, vx: 0, vy: 0, k: 14 + Math.random() * 16, s: 1.3 + Math.random() * 1.7, t: TONOS[i % 5] }))
      formar()
      if (quieto) pintar(0, 0)
    }
    siguiente.current = () => {
      if (!puntos.length) return
      cual = (cual + 1) % teAmo.palabras.length
      nota(cual * 2)
      for (const p of puntos) {
        const a = Math.random() * 6.3, v = 200 + Math.random() * 900
        p.vx = Math.cos(a) * v
        p.vy = Math.sin(a) * v
      }
      formar()
      if (quieto) pintar(0, 0)
    }
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      cancelAnimationFrame(raf)
      if (visible && !quieto && vivo) { previo = performance.now(); raf = requestAnimationFrame(ciclo) }
    })
    document.fonts.load(`700 80px ${letra}`).catch(() => {}).then(() => {
      if (!vivo) return
      medir()
      io.observe(cv)
    })
    window.addEventListener('resize', medir)
    return () => { vivo = false; visible = false; io.disconnect(); cancelAnimationFrame(raf); window.removeEventListener('resize', medir) }
  }, [])

  return (
    <section className="tramo teamo">
      <Aparece>
        <h2>{teAmo.titulo}</h2>
        <p className="intro">{teAmo.intro}</p>
      </Aparece>
      <button className="teamo__boton" onClick={() => siguiente.current()} aria-label="Cambiar la palabra"><canvas ref={lienzo} role="img" /></button>
    </section>
  )
}

export default TeAmo
