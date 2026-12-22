'use client'
import { useRef, useState } from 'react'
import { carta } from '@/historia'
import { corazonesDesde } from './efectos'
import { Flor } from './Jardin'
import Oso from './Oso'

const Adorno = ({ className }) => (
  <svg className={`adorno ${className}`} viewBox="0 0 120 120" aria-hidden="true">
    <path d="M58 14a28 28 0 1 0 22 42A23 23 0 0 1 58 14z" fill="#a98bf5" />
    <g fill="#5f86ff"><path d="M88 22c1 6 3 8 9 9-6 1-8 3-9 9-1-6-3-8-9-9 6-1 8-3 9-9zM22 78c1 5 2 6 7 7-5 1-6 2-7 7-1-5-2-6-7-7 5-1 6-2 7-7z" /></g>
    <path d="M70 96C52 82 60 70 70 80c10-10 18 2 0 16" fill="#7a4df0" />
    <g fill="#a98bf5"><circle cx="102" cy="58" r="2.500" /><circle cx="42" cy="100" r="2.500" /><circle cx="14" cy="58" r="2" /></g>
  </svg>
)

const Carta = ({ repetir }) => {
  const [paso, setPaso] = useState('cerrada') // cerrada | abriendo | leyendo
  const sobre = useRef(null)
  const abrir = () => {
    if (paso !== 'cerrada') return
    corazonesDesde(sobre.current, 40)
    setPaso('abriendo')
    setTimeout(() => setPaso('leyendo'), 1500)
  }
  if (paso !== 'leyendo') return (
    <>
      <h2>{carta.sobre}</h2>
      <button className={`sobre sobre--${paso}`} ref={sobre} onClick={abrir}>
        <span className="sobre__atras" />
        <span className="sobre__hoja" />
        <span className="sobre__frente"><svg viewBox="0 0 320 210" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0L160 118 320 0V210H0z" fill="#8a63f2" /><path d="M0 210L132 98q28-20 56 0L320 210z" fill="#9d7bf8" /></svg></span>
        <span className="sobre__solapa"><svg viewBox="0 0 320 130" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0H320L176 120q-16 12-32 0z" fill="#7449e2" /></svg></span>
        <span className="sobre__sello"><svg viewBox="-20 -20 40 40" aria-hidden="true"><circle r="19" fill="#3f6bf5" /><circle r="14" fill="none" stroke="#a9c0ff" strokeWidth="1.500" /><path d="M0 9C-15-2-8-12 0-4 8-12 15-2 0 9" fill="#e6ecff" /></svg></span>
        <span className="sobre__dice">{carta.abrir}</span>
      </button>
    </>
  )
  return (
    <article className="hoja" tabIndex={-1} ref={el => el?.focus({ preventScroll: true })}>
      <Adorno className="adorno--a" /><Adorno className="adorno--b" />
      <h2>{carta.saludo}</h2>
      {carta.parrafos.map((p, i) => <p key={i} style={{ '--i': i }}>{p}</p>)}
      <p className="hoja__firma" style={{ '--i': carta.parrafos.length }}>{carta.despedida}<b>{carta.firma}</b></p>
      <svg className="hoja__ramo" viewBox="0 0 300 130" aria-hidden="true">
        {[[60, 100, 0.62, -26], [92, 110, 0.8, -12], [208, 110, 0.8, 12], [240, 100, 0.62, 26]].map(([x, y, s, r], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><Flor tipo={3} color={i % 2} alto={64} retraso={2 + i * 0.25} /></g>)}
        <g transform="translate(150 82) scale(.62)"><Oso tono="azul" /></g>
      </svg>
      <button className="enlace" onClick={repetir}>Volver a unir las estrellas</button>
    </article>
  )
}

export default Carta
