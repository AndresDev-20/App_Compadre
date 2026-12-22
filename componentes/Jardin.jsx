'use client'
import { useRef, useState } from 'react'
import { jardin } from '@/historia'
import { corazones, nota } from './efectos'
import Aparece from './Aparece'
import Oso from './Oso'

const vueltas = (n, d, fill, extra) => Array.from({ length: n }, (_, i) => <path key={i} d={d} fill={fill} transform={`rotate(${i * 360 / n})`} {...extra} />)

const ROSA = [['#4a1fb8', '#6f3be6', '#8f5cf7', '#b48bff', '#d8c2ff'], ['#1f3bb0', '#3860e0', '#5b83f5', '#8fb0ff', '#cfdeff']]
const Rosa = ({ color }) => {
  const [a, b, c, d, e] = ROSA[color]
  return (
    <g transform="translate(0 -8)">
      <path d="M-17 8C-24 16-27 14-30 22-18 24-8 20 0 15 8 20 18 24 30 22 27 14 24 16 17 8z" fill="#4a6fd6" />
      <path d="M-25-14C-27-32-13-41 0-38 13-41 27-32 25-14 22 6-22 6-25-14z" fill={a} />
      <path d="M-17-22C-16-37 16-37 17-22 17-6 9 4 0 6-9 4-17-6-17-22z" fill={d} />
      <path d="M-12-25C-10-34 10-34 12-25 9-18-9-18-12-25z" fill={b} />
      <path d="M-6-26C-3-31 7-30 6-25S-3-20-4-24 2-28 3-25" fill="none" stroke={e} strokeWidth="2" strokeLinecap="round" />
      <path d="M-28-17C-14-20-4-8-1 15-20 17-32 2-28-17z" fill={c} /><path d="M28-17C14-20 4-8-5 15 20 18 32 2 28-17z" fill={b} />
      <path d="M-28-17C-16-18-6-8-2 8M28-17C16-18 5-9-1 8" fill="none" stroke={e} strokeWidth="1.800" strokeLinecap="round" opacity=".8" />
    </g>
  )
}

// 0 tulipán, 1 margarita, 2 rosa abierta, 3 rosa de lado. Crece desde el suelo y luego abre
export const Flor = ({ tipo = 0, alto = 90, retraso = 0, color = 0 }) => (
  <g className="flor" style={{ '--r': `${retraso}s` }}>
    <path className="flor__tallo" pathLength="1" d={`M0 0C-7 ${-alto * 0.35} 7 ${-alto * 0.65} 0 ${-alto}`} />
    <g className="flor__hojas" fill="#5f86e8">
      <path d={`M-1 ${-alto * 0.28}c-20-3-26-17-27-27 14 0 26 9 27 27z`} />
      <path d={`M2 ${-alto * 0.42}c18-3 24-15 25-24-13 0-24 8-25 24z`} fill="#4a6fd6" />
    </g>
    <g transform={`translate(0 ${-alto})`}><g className="flor__petalos">
      {tipo === 0 && <>
        <path d="M-19-25C-8-22 8-22 19-25 25-3 14 9 0 9S-25-3-19-25z" fill="#7a4df0" />
        <path d="M-19-25C-8-20-3-5-4 8-20 6-24-8-19-25z" fill="#a97bff" /><path d="M19-25C8-20 3-5 4 8 20 6 24-8 19-25z" fill="#9263f7" />
        <path d="M0-31C11-20 11-2 0 8-11-2-11-20 0-31z" fill="#cbb0ff" />
      </>}
      {tipo === 1 && <>
        {vueltas(12, 'M0-5C-7-14-6-27 0-31 6-27 7-14 0-5z', '#8fb0ff')}
        {vueltas(12, 'M0-4C-5-10-4-19 0-22 4-19 5-10 0-4z', '#dbe5ff', { opacity: 0.85 })}
        <circle r="8.500" fill="#5b34c9" /><circle r="5" cx="-1" cy="-1" fill="#8f68f2" />
      </>}
      {tipo === 2 && <>
        {vueltas(6, 'M0 2C-19-5-19-26 0-29 19-26 19-5 0 2z', '#6a3be0')}
        {vueltas(5, 'M0 2C-14-4-14-20 0-22 14-20 14-4 0 2z', '#9468f8')}
        {vueltas(4, 'M0 2C-9-3-9-13 0-15 9-13 9-3 0 2z', '#c2a3ff')}
        <path d="M-5 0c0-7 10-7 10 0s-7 6-7 1 5-3 4 0" stroke="#5b2fd0" strokeWidth="2" fill="none" strokeLinecap="round" />
      </>}
      {tipo === 3 && <Rosa color={color} />}
    </g></g>
  </g>
)

const LUGARES = [[200, 352, 128, 1, 2], [118, 358, 108, 0.95, 3], [284, 356, 112, 0.95, 1], [66, 372, 92, 0.9, 1], [336, 370, 90, 0.9, 3], [156, 384, 84, 0.95, 3], [246, 384, 86, 0.95, 0], [100, 400, 66, 0.85, 2], [304, 400, 68, 0.85, 3]]

const Mariposa = ({ i }) => (
  <g className="mariposa" style={{ '--i': i }}>
    <path className="ala" d="M0 0C-16-18-26-6-18 3-24 12-10 18 0 3z" fill={i % 2 ? '#8fb0ff' : '#c49bff'} />
    <path className="ala ala--d" d="M0 0C16-18 26-6 18 3 24 12 10 18 0 3z" fill={i % 2 ? '#6b93ff' : '#a47bff'} />
    <path d="M0-5V8" stroke="#f1eaff" strokeWidth="2.200" strokeLinecap="round" />
  </g>
)

const Jardin = () => {
  const [van, setVan] = useState(0)
  const caja = useRef(null)
  const { frases } = jardin
  const lleno = van === frases.length

  const sembrar = () => {
    const r = caja.current.getBoundingClientRect()
    if (lleno) return corazones(r.left + r.width / 2, r.top + r.height / 2, 40)
    const [x, y, alto] = LUGARES[van]
    nota(van)
    setTimeout(() => corazones(r.left + r.width * x / 400, r.top + r.height * (y - alto) / 440, van === frases.length - 1 ? 90 : 14), 900)
    setVan(van + 1)
  }

  return (
    <section className="tramo jardin">
      <Aparece>
        <h2>{jardin.titulo}</h2>
        <p className="intro">{jardin.intro}</p>
      </Aparece>
      <Aparece retraso={120} className="jardin__caja">
        <button className="jardin__suelo" ref={caja} onClick={sembrar} aria-label={lleno ? 'El jardín está completo' : 'Sembrar una flor'}>
          <svg viewBox="0 0 400 440" aria-hidden="true">
            <defs>
              <linearGradient id="j-cielo" x2="0" y2="1"><stop offset="0" stopColor="#1b1056" /><stop offset=".55" stopColor="#4a2fb4" /><stop offset="1" stopColor="#7d8dff" /></linearGradient>
              <linearGradient id="j-suelo" x2="0" y2="1"><stop offset="0" stopColor="#3f4fc4" /><stop offset="1" stopColor="#1d1360" /></linearGradient>
            </defs>
            <rect width="400" height="440" fill="url(#j-cielo)" />
            <circle cx="318" cy="78" r="34" fill="#efe8ff" /><circle cx="306" cy="70" r="6" fill="#cbbcf5" /><circle cx="326" cy="90" r="8" fill="#cbbcf5" /><circle cx="330" cy="64" r="4" fill="#cbbcf5" />
            {[[50, 50], [110, 96], [190, 40], [240, 116], [70, 150], [370, 160], [150, 150]].map(([x, y], i) => <circle key={i} className="titila" style={{ '--i': i }} cx={x} cy={y} r="2" fill="#fff" />)}
            <path d="M0 330C90 292 170 312 240 304S350 290 400 316V440H0z" fill="#3a3bb4" />
            <path d="M0 356C110 326 260 330 400 352V440H0z" fill="url(#j-suelo)" />
            {LUGARES.slice(0, van).map(([x, y, alto, s, tipo], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><g className="mece" style={{ '--i': i }}><Flor tipo={tipo} alto={alto} color={i % 2} /></g></g>)}
            {!lleno && <g transform={`translate(${LUGARES[van][0]} ${LUGARES[van][1]})`}><g className="semilla"><ellipse rx="17" ry="6" fill="#cbb0ff" opacity=".45" /><path d="M0 1C-12-8-6-16 0-9 6-16 12-8 0 1" fill="#f1eaff" /></g></g>}
            {lleno && <g transform="translate(200 392) scale(.52)"><g className="asoma"><Oso tono="morado" mono /></g></g>}
            {lleno && [0, 1, 2, 3].map(i => <Mariposa key={i} i={i} />)}
          </svg>
        </button>
        <p className="jardin__frase" aria-live="polite">{van > 0 && <span key={van}>{frases[van - 1]}</span>}{lleno && <strong>{jardin.final}</strong>}</p>
        {lleno && <button className="enlace" onClick={() => setVan(0)}>Sembrar otra vez</button>}
      </Aparece>
    </section>
  )
}

export default Jardin
