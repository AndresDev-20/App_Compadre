'use client'
import { useEffect, useRef } from 'react'
import { nota, sinMovimiento, trueno } from './efectos'

const TONOS = [['#c49bff', '#f1e6ff'], ['#6b93ff', '#dbe6ff'], ['#ff8fd0', '#ffe3f4'], ['#8f5bff', '#c9b0ff'], ['#7fd0ff', '#ffffff']]
const MAXIMO = 1900
const azar = (a, b) => a + Math.random() * (b - a)

// Cada función da la dirección de una chispa; el corazón sigue la curva de un corazón de verdad
const FORMAS = {
  corazon: (i, n) => {
    const a = i / n * Math.PI * 2
    return [Math.sin(a) ** 3, -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) / 16]
  },
  flor: () => {
    const a = Math.random() * 6.283, r = Math.sqrt(Math.random())
    return [Math.cos(a) * r, Math.sin(a) * r]
  },
  aro: (i, n) => [Math.cos(i / n * 6.283), Math.sin(i / n * 6.283)],
}

// Fuegos artificiales. "lanzar" recibe el punto que ella tocó
const Fuegos = ({ lanzar }) => {
  const lienzo = useRef(null)

  useEffect(() => {
    const cv = lienzo.current
    const c = cv.getContext('2d')
    const quieto = sinMovimiento()
    let w, h, raf = 0, previo = 0, ocupado = false
    let cohetes = [], chispas = []
    const relojes = new Set()
    const luego = (ms, f) => { const id = setTimeout(() => { relojes.delete(id); f() }, ms); relojes.add(id) }

    const medir = () => {
      const dpr = Math.min(1.5, devicePixelRatio || 1)
      w = cv.clientWidth
      h = cv.clientHeight
      cv.width = w * dpr
      cv.height = h * dpr
      c.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    const dibujarCorazon = (x, y, s) => {
      c.beginPath()
      c.moveTo(x, y + s)
      c.bezierCurveTo(x - s * 2, y - s * 0.4, x - s, y - s * 1.5, x, y - s * 0.5)
      c.bezierCurveTo(x + s, y - s * 1.5, x + s * 2, y - s * 0.4, x, y + s)
      c.fill()
    }
    const estallar = (x, y, forma, tam, tonos) => {
      const agregar = (tipo, n, radio, color, vida, amor) => {
        for (let i = 0; i < n && chispas.length < MAXIMO; i++) {
          const [dx, dy] = FORMAS[tipo](i, n)
          const v = radio * 2.3 * azar(0.96, 1.04)
          chispas.push({ x, y, vx: dx * v, vy: dy * v, t: 0, vida: vida * azar(0.8, 1.15), color, amor, s: amor ? azar(3, 5.5) : azar(1.3, 2.4), f: Math.random() * 6 })
        }
      }
      if (forma === 'corazon') {
        agregar('corazon', 90, tam, tonos[0], 2.1)
        agregar('corazon', 60, tam * 0.72, tonos[1], 1.9)
        agregar('flor', 18, tam * 0.5, tonos[1], 1.6, true)
      } else if (forma === 'aro') {
        agregar('aro', 26, tam, tonos[0], 2, true)
        agregar('flor', 90, tam * 0.75, tonos[1], 1.7)
      } else {
        agregar('flor', 130, tam, tonos[0], 2)
        agregar('flor', 22, tam * 0.9, tonos[1], 2.2, true)
      }
      nota(Math.floor(azar(0, 8)))
      trueno()
      andar()
    }
    const subir = (x, y, forma, tam, tonos) => {
      cohetes.push({ x: x + azar(-30, 30), y: h * 0.86, x0: 0, y0: h * 0.86, xf: x, yf: y, t: 0, dura: azar(0.75, 1), forma, tam, tonos })
      cohetes.at(-1).x0 = cohetes.at(-1).x
      andar()
    }
    const ciclo = (t) => {
      const dt = Math.min(0.04, (t - previo) / 1000)
      previo = t
      c.clearRect(0, 0, w, h)
      c.globalCompositeOperation = 'lighter'
      c.lineCap = 'round'
      cohetes = cohetes.filter(k => {
        k.t += dt / k.dura
        if (k.t >= 1) { estallar(k.xf, k.yf, k.forma, k.tam, k.tonos); return false }
        const en = (p) => { const q = 1 - (1 - Math.max(0, p)) ** 2; return [k.x0 + (k.xf - k.x0) * q, k.y0 + (k.yf - k.y0) * q] }
        const [x, y] = en(k.t), [a, b] = en(k.t - 0.14)
        c.globalAlpha = 0.9
        c.strokeStyle = k.tonos[1]
        c.lineWidth = 2.6
        c.beginPath(); c.moveTo(a, b); c.lineTo(x, y); c.stroke()
        c.fillStyle = '#fff'
        dibujarCorazon(x, y, 4)
        return true
      })
      const freno = Math.exp(-2.3 * dt)
      chispas = chispas.filter(p => {
        p.t += dt
        if (p.t > p.vida) return false
        p.vx *= freno
        p.vy = p.vy * freno + 34 * dt
        p.x += p.vx * dt
        p.y += p.vy * dt
        const queda = 1 - p.t / p.vida
        c.globalAlpha = Math.min(1, queda * 1.7) * (queda < 0.5 ? 0.65 + 0.35 * Math.sin(p.t * 22 + p.f) : 1)
        if (p.amor) { c.fillStyle = p.color; dibujarCorazon(p.x, p.y, p.s) } else {
          c.strokeStyle = p.color
          c.lineWidth = p.s
          c.beginPath(); c.moveTo(p.x - p.vx * 0.07, p.y - p.vy * 0.07); c.lineTo(p.x, p.y + 0.1); c.stroke()
        }
        return true
      })
      c.globalAlpha = 1
      c.globalCompositeOperation = 'source-over'
      raf = cohetes.length || chispas.length ? requestAnimationFrame(ciclo) : 0
      if (!raf) c.clearRect(0, 0, w, h)
    }
    const andar = () => { if (!raf) { previo = performance.now(); raf = requestAnimationFrame(ciclo) } }

    lanzar.current = (x, y, siempre) => {
      const base = Math.min(w * 0.3, h * 0.2, 190)
      estallar(x, y, 'corazon', base, TONOS[2])
      if ((ocupado && !siempre) || quieto) return
      ocupado = true
      const formas = ['flor', 'corazon', 'aro', 'corazon', 'flor', 'corazon', 'aro', 'corazon', 'flor']
      const sitios = [0.75, 0.3, 0.55, 0.8, 0.2, 0.5, 0.85, 0.25, 0.65]
      formas.forEach((f, i) => luego(300 + i * 430, () =>
        subir(w * sitios[i], h * azar(0.16, 0.46), f, base * azar(0.75, 1.05), TONOS[i % TONOS.length])))
      // El gran final: un corazón gigante rodeado de otros más pequeños
      luego(4700, () => {
        subir(w * 0.5, h * 0.38, 'corazon', Math.min(w * 0.44, h * 0.33), TONOS[0])
        subir(w * 0.15, h * 0.28, 'corazon', base * 0.6, TONOS[1])
        subir(w * 0.85, h * 0.28, 'corazon', base * 0.6, TONOS[2])
      })
      luego(6200, () => { ocupado = false })
    }

    medir()
    window.addEventListener('resize', medir)
    return () => {
      lanzar.current = null
      relojes.forEach(clearTimeout)
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', medir)
    }
  }, [lanzar])

  return <canvas className="fuegos" ref={lienzo} aria-hidden="true" />
}

export default Fuegos
