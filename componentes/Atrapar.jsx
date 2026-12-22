'use client'
import { useEffect, useRef, useState } from 'react'
import { estrellas } from '@/historia'
import { corazones, corazonesDesde, nota, sinMovimiento } from './efectos'
import { useGanado } from './useGanado'
import Aparece from './Aparece'
import { Flor } from './Jardin'

const TODAS = estrellas.frases.length
export const ESTRELLA = 'M0-20C3-8 5-6 19-6 9 2 7 5 12 18 2 10-2 10-12 18-7 5-9 2-19-6-5-6-3-8 0-20z'

const Tablero = ({ ganar }) => {
  const [hechas, setHechas] = useState([])
  const [aviso, setAviso] = useState(null)
  const [gano, setGano] = useState(false)
  const campo = useRef(null)
  const botones = useRef([])
  const astros = useRef([])
  const intentos = useRef(0)
  const entregar = useRef(ganar)
  entregar.current = ganar

  useEffect(() => {
    const quieto = sinMovimiento()
    let raf, previo = 0, visible = true
    astros.current = Array.from({ length: TODAS }, (_, i) => {
      const a = Math.random() * 6.283
      const v = 38 + i * 7
      return { x: 0.12 + 0.76 * ((i * 0.37 + 0.1) % 1), y: 0.12 + 0.76 * ((i * 0.61 + 0.2) % 1), vx: Math.cos(a) * v, vy: Math.sin(a) * v }
    })
    const mover = (t) => {
      const dt = Math.min(0.05, (t - previo) / 1000)
      previo = t
      const w = campo.current.clientWidth - 64, h = campo.current.clientHeight - 64
      const quedan = botones.current.filter(Boolean).length
      const prisa = 1 + (TODAS - quedan) * 0.13
      astros.current.forEach((e, i) => {
        if (!quieto) {
          e.x += e.vx * dt * prisa / w
          e.y += e.vy * dt * prisa / h
          if (e.x < 0 || e.x > 1) { e.vx *= -1; e.x = Math.min(1, Math.max(0, e.x)) }
          if (e.y < 0 || e.y > 1) { e.vy *= -1; e.y = Math.min(1, Math.max(0, e.y)) }
        }
        const b = botones.current[i]
        if (b) b.style.transform = `translate(${e.x * w}px, ${e.y * h}px)`
      })
      if (visible) raf = requestAnimationFrame(mover)
    }
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      cancelAnimationFrame(raf)
      if (visible) raf = requestAnimationFrame(mover)
    })
    io.observe(campo.current)
    return () => { io.disconnect(); visible = false; cancelAnimationFrame(raf) }
  }, [])

  useEffect(() => {
    if (!gano) return
    const ids = [0, 350, 700, 1200].map((ms, i) => setTimeout(() => {
      const r = campo.current.getBoundingClientRect()
      corazones(r.left + r.width * [0.5, 0.2, 0.8, 0.5][i], r.top + r.height * [0.5, 0.35, 0.35, 0.6][i], 45)
    }, ms))
    ids.push(setTimeout(() => entregar.current(), 3600))
    return () => ids.forEach(clearTimeout)
  }, [gano])

  const tocar = (i, e) => {
    // La última es tímida: se escapa dos veces
    if (hechas.length === TODAS - 1 && intentos.current < estrellas.timida.length) {
      const a = astros.current[i]
      a.x = (a.x + 0.35 + Math.random() * 0.3) % 1
      a.y = (a.y + 0.35 + Math.random() * 0.3) % 1
      setAviso(estrellas.timida[intentos.current++])
      nota(1)
      return
    }
    nota(hechas.length)
    corazonesDesde(e.currentTarget, 14)
    setAviso(estrellas.frases[i])
    const van = [...hechas, i]
    setHechas(van)
    if (van.length === TODAS) setTimeout(() => setGano(true), 1800)
  }

  return (
    <div className="juego">
      <p className="juego__guia">{gano ? estrellas.ganaste : estrellas.instrucciones}</p>
      <div className="campo" ref={campo}>
        {estrellas.frases.map((_, i) => !hechas.includes(i) && (
          <button key={i} ref={(b) => { botones.current[i] = b }} className="astro" onPointerDown={e => tocar(i, e)} onClick={e => e.detail === 0 && tocar(i, e)} aria-label={`Estrella ${i + 1}`}>
            <svg viewBox="-24 -24 48 48" aria-hidden="true"><path d={ESTRELLA} /></svg>
          </button>
        ))}
        <p className="campo__frase" aria-live="polite">{aviso && <span key={aviso}>{aviso}</span>}</p>
      </div>
      <p className="frasco" aria-label={`${hechas.length} de ${TODAS} estrellas`}>
        {estrellas.frases.map((_, i) => <svg key={i} viewBox="-24 -24 48 48" className={i < hechas.length ? 'llena' : ''} aria-hidden="true"><path d={ESTRELLA} /></svg>)}
      </p>
      {!gano && <button className="enlace" onClick={ganar}>Saltar el juego y ver la sorpresa</button>}
    </div>
  )
}

const Atrapar = () => {
  const [ganado, ganar, repetir] = useGanado('estrellas')
  const { titulo, estrofas } = estrellas.poema
  return (
    <section className="tramo atrapar">
      <Aparece como="h2">{ganado ? titulo : estrellas.titulo}</Aparece>
      {ganado ? (
        <div className="poema">
          {estrofas.map((e, i) => <p key={i} style={{ '--i': i }}>{e}</p>)}
          <svg className="poema__rosas" viewBox="0 0 300 120" aria-hidden="true">{[[90, -20], [120, -9], [150, 0], [180, 9], [210, 20]].map(([x, r], i) => <g key={i} transform={`translate(${x} 116) rotate(${r}) scale(.85)`}><Flor tipo={3} color={i % 2} alto={[60, 82, 96, 82, 60][i]} retraso={2 + i * 0.3} /></g>)}</svg>
          <button className="enlace" onClick={repetir}>Jugar otra vez</button>
        </div>
      ) : <Aparece retraso={120}><Tablero ganar={ganar} /></Aparece>}
    </section>
  )
}

export default Atrapar
