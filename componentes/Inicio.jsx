'use client'
import { useEffect, useRef, useState } from 'react'
import { bienvenida } from '@/historia'
import { corazonesDesde, nota } from './efectos'
import { Flor } from './Jardin'
import Oso from './Oso'

// Lo primero que ve. Al tocar "Iniciar" arranca la canción y un corazón abre la página
const Inicio = ({ alIniciar, alSalir }) => {
  const [sale, setSale] = useState(false)
  const boton = useRef(null)

  useEffect(() => {
    document.documentElement.style.overflow = 'hidden'
    return () => { document.documentElement.style.overflow = '' }
  }, [])

  const iniciar = () => {
    if (sale) return
    alIniciar() // va primero: el celular solo deja sonar música justo en el toque
    ;[0, 2, 4, 7].forEach((n, i) => setTimeout(() => nota(n), i * 130))
    corazonesDesde(boton.current, 90)
    setSale(true)
    setTimeout(alSalir, 1900)
  }

  return (
    <div className={`inicio ${sale ? 'inicio--sale' : ''}`} role="dialog" aria-modal="true" aria-labelledby="inicio-hola">
      <div className="inicio__cielo" aria-hidden="true">{Array.from({ length: 36 }, (_, i) => <i key={i} style={{ left: `${(i * 37.7 + 5) % 100}%`, top: `${(i * 23.3 + 4) % 78}%`, animationDelay: `${-(i % 7) * 0.4}s`, scale: 0.6 + (i % 4) * 0.4 }} />)}</div>
      <div className="inicio__dentro">
        <svg className="inicio__corona" viewBox="-60 -42 120 66" aria-hidden="true">
          <path d="M-48 18L-56-20-28-2 0-36 28-2 56-20 48 18z" fill="#b99aff" stroke="#efe6ff" strokeWidth="3" strokeLinejoin="round" />
          <path d="M0 13C-14 3-8-8 0-1 8-8 14 3 0 13" fill="#5f8dff" /><g fill="#f4efff"><circle cx="-56" cy="-22" r="5" /><circle cy="-37" r="5" /><circle cx="56" cy="-22" r="5" /></g><circle cx="-29" cy="8" r="4" fill="#5f8dff" /><circle cx="29" cy="8" r="4" fill="#5f8dff" />
        </svg>
        <p className="inicio__hola" id="inicio-hola">{bienvenida.hola}</p>
        <p className="inicio__texto">{bienvenida.texto}</p>
        <p className="inicio__frase">{bienvenida.frase}</p>
        <button className="boton inicio__boton" ref={boton} onClick={iniciar} autoFocus>{bienvenida.boton}<svg viewBox="-12 -12 24 24" aria-hidden="true"><path d="M0 10C-19-5-10-16 0-7 10-16 19-5 0 10" /></svg></button>
        <p className="inicio__nota">{bienvenida.nota}</p>
      </div>
      <svg className="inicio__osos" viewBox="0 0 400 190" aria-hidden="true">
        <ellipse cx="200" cy="180" rx="185" ry="16" fill="#6f56e0" opacity=".45" />
        {[[34, 182, 96, -10], [82, 184, 62, -4], [366, 182, 96, 10], [318, 184, 62, 4]].map(([x, y, a, r], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${r}) scale(.85)`}><g className="mece" style={{ '--i': i }}><Flor tipo={3} color={i % 2} alto={a} retraso={0.5 + i * 0.2} /></g></g>)}
        <g transform="translate(150 108)"><Oso tono="azul" /></g>
        <g transform="translate(250 108)"><Oso tono="morado" mono /></g>
      </svg>
      <svg className="inicio__abre" viewBox="-12 -12 24 24" aria-hidden="true"><path d="M0 10C-19-5-10-16 0-7 10-16 19-5 0 10" /></svg>
    </div>
  )
}

export default Inicio
