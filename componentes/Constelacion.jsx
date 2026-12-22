'use client'
import { useEffect, useRef, useState } from 'react'
import { constelacion } from '@/historia'
import { corazonesDesde, nota } from './efectos'
import { useGanado } from './useGanado'
import { ESTRELLA } from './Atrapar'
import Aparece from './Aparece'
import Carta from './Carta'

const PUNTOS = [[150, 88], [184, 48], [230, 42], [266, 76], [264, 126], [224, 184], [150, 246], [76, 184], [36, 126], [34, 76], [70, 42], [116, 48]]

const Cielito = ({ ganar }) => {
  const [van, setVan] = useState(0)
  const [mal, setMal] = useState(false)
  const caja = useRef(null)
  const entregar = useRef(ganar)
  entregar.current = ganar
  const listo = van === PUNTOS.length

  useEffect(() => {
    if (!listo) return
    corazonesDesde(caja.current, 90)
    const id = setTimeout(() => entregar.current(), 4200)
    return () => clearTimeout(id)
  }, [listo])

  const tocar = (i) => {
    if (i < van || listo) return
    if (i !== van) return setMal(true)
    setMal(false)
    nota(i)
    setVan(van + 1)
  }

  return (
    <div className="juego">
      <p className="juego__guia" aria-live="polite">{listo ? constelacion.ganaste : mal ? constelacion.mal : constelacion.instrucciones}</p>
      <svg ref={caja} className={`dibujo ${listo ? 'dibujo--listo' : ''}`} viewBox="0 0 300 285">
        <path className="dibujo__relleno" d="M150 88C160 58 178 44 204 40 236 36 262 52 268 84 274 120 250 158 224 184 200 208 176 226 150 246 124 226 100 208 76 184 50 158 26 120 32 84 38 52 64 36 96 40 122 44 140 58 150 88z" />
        {PUNTOS.map(([x, y], i) => {
          const [a, b] = PUNTOS[(i + 1) % PUNTOS.length]
          return i < van - 1 || listo ? <line key={i} x1={x} y1={y} x2={a} y2={b} pathLength="1" /> : null
        })}
        <text x="150" y="152" className="dibujo__letras">M y A</text>
        {PUNTOS.map(([x, y], i) => (
          <g key={i} transform={`translate(${x} ${y})`} className={`punto ${i < van ? 'punto--listo' : ''} ${i === van ? 'punto--sigue' : ''}`} role="button" tabIndex={0} aria-label={`Estrella ${i + 1}`} onClick={() => tocar(i)} onKeyDown={e => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), tocar(i))}>
            <circle r="21" fill="transparent" />
            <path d={ESTRELLA} transform="scale(.48)" />
            {!listo && <text x={x < 150 ? -15 : 15} y={y < 100 ? -10 : 16}>{i + 1}</text>}
          </g>
        ))}
      </svg>
      {!listo && <button className="enlace" onClick={ganar}>Saltar el juego y ver la carta</button>}
    </div>
  )
}

const Constelacion = () => {
  const [ganado, ganar, repetir] = useGanado('constelacion')
  return (
    <section className="tramo constelacion">
      {ganado ? <Carta repetir={repetir} /> : (
        <>
          <Aparece como="h2">{constelacion.titulo}</Aparece>
          <Aparece retraso={120}><Cielito ganar={ganar} /></Aparece>
        </>
      )}
    </section>
  )
}

export default Constelacion
