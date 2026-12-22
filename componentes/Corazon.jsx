'use client'
import { useRef, useState } from 'react'
import { corazon } from '@/historia'
import { corazonesDesde, nota } from './efectos'
import Aparece from './Aparece'

const FORMA = 'M0 78C-34 52-92 14-92-34-92-68-68-88-42-88-22-88-8-76 0-58 8-76 22-88 42-88 68-88 92-68 92-34 92 14 34 52 0 78z'

const Corazon = () => {
  const [n, setN] = useState(0)
  const caja = useRef(null)
  const tocar = () => {
    nota(n % 10)
    corazonesDesde(caja.current, n % 8 === 7 ? 90 : 26)
    setN(n + 1)
  }
  const lleno = n === 0 ? 0 : (n - 1) % 8 + 1
  return (
    <section className="tramo corazon">
      <Aparece>
        <h2>{corazon.titulo}</h2>
        <p className="intro">{corazon.intro}</p>
      </Aparece>
      <Aparece retraso={120}>
        <button className="corazon__boton" ref={caja} onClick={tocar} aria-label="Tocar el corazón">
          {n > 0 && <><i key={`a${n}`} className="onda" /><i key={`b${n}`} className="onda onda--2" /></>}
          <svg viewBox="-110 -105 220 200" aria-hidden="true">
            <defs>
              <radialGradient id="c-vidrio" cx=".32" cy=".22" r=".95"><stop offset="0" stopColor="#d9c6ff" /><stop offset=".4" stopColor="#7e57ea" /><stop offset="1" stopColor="#2c1a86" /></radialGradient>
              <linearGradient id="c-agua" x2="0" y2="1"><stop offset="0" stopColor="#c79bff" /><stop offset=".5" stopColor="#8b5cff" /><stop offset="1" stopColor="#3f6bf5" /></linearGradient>
              <clipPath id="c-forma"><path d={FORMA} /></clipPath>
            </defs>
            <path d={FORMA} fill="url(#c-vidrio)" />
            <g clipPath="url(#c-forma)"><g style={{ transform: `translateY(${90 - lleno * 23.500}px)`, transition: 'transform 1s cubic-bezier(.3, 1.3, .5, 1)' }}><path className="agua" d="M-200 0Q-175-11-150 0T-100 0-50 0 0 0 50 0 100 0 150 0 200 0V240H-200z" fill="url(#c-agua)" /></g></g>
            <path d="M-74-38C-73-60-58-72-42-73" stroke="#fff" strokeWidth="9" strokeLinecap="round" fill="none" opacity=".75" /><circle cx="-73" cy="-20" r="4.500" fill="#fff" opacity=".75" />
            <text x="0" y="8">Mariana</text>
          </svg>
        </button>
        <p className="corazon__frase" aria-live="polite">{n > 0 && <span key={n}>{corazon.frases[(n - 1) % corazon.frases.length]}</span>}</p>
        <p className="corazon__cuenta">{n > 0 && `${n} ${corazon.cuenta[n === 1 ? 0 : 1]} de ∞`}</p>
      </Aparece>
    </section>
  )
}

export default Corazon
