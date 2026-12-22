'use client'
import { useRef, useState } from 'react'
import { el, ella, portada } from '@/historia'
import { corazonesDesde, nota } from './efectos'
import Luna from './Luna'

// Los dos sentados en la loma, de espaldas, mirando la luna
const Pareja = () => (
  <svg className="loma" viewBox="0 0 800 230" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
    <defs>
      <linearGradient id="loma-a" x2="0" y2="1"><stop offset="0" stopColor="#3a26a0" /><stop offset=".5" stopColor="#1f1263" /><stop offset="1" stopColor="#1a0f52" /></linearGradient>
      <linearGradient id="loma-b" x2="0" y2="1"><stop offset="0" stopColor="#2b3fb4" /><stop offset="1" stopColor="#1c1560" /></linearGradient>
      <linearGradient id="el-saco" x2="0" y2="1"><stop offset="0" stopColor="#4f7bff" /><stop offset="1" stopColor="#1d2f94" /></linearGradient>
      <linearGradient id="ella-saco" x2="0" y2="1"><stop offset="0" stopColor="#b48bff" /><stop offset="1" stopColor="#5a2bb0" /></linearGradient>
      <linearGradient id="pelo" x2="0" y2="1"><stop offset="0" stopColor="#2c1a66" /><stop offset="1" stopColor="#120a35" /></linearGradient>
      <linearGradient id="melena" x2=".3" y2="1"><stop offset="0" stopColor="#5a37b8" /><stop offset="1" stopColor="#2d1770" /></linearGradient>
    </defs>
    <path d="M0 150C130 100 240 128 380 146S650 92 800 132V230H0z" fill="url(#loma-b)" opacity=".75" />
    <path d="M0 200C180 176 270 134 400 134s230 40 400 62V230H0z" fill="url(#loma-a)" />
    <g className="pareja">
      <path d="M352 142c-2-34 6-54 27-55 22 0 31 20 29 55z" fill="url(#el-saco)" />
      <path d="M371 78h16v14c-5 4-11 4-16 0z" fill="#8f6bc4" />
      <path d="M362 66c-1-15 7-23 18-23s18 8 17 23c0 12-7 19-17 19s-18-7-18-19z" fill="url(#pelo)" />
      <path d="M365 52c2-10 12-14 20-11 8 1 13 7 12 15z" fill="#2c1a66" />
      <path d="M360 66c-3-1-3 7 2 8zM399 66c3-1 3 7-2 8z" fill="#8f6bc4" />
      <g transform="rotate(-8 424 140)">
        <path d="M393 143c-1-31 9-46 32-47 23 1 32 16 31 47z" fill="url(#ella-saco)" />
        <path d="M405 75c0-15 8-24 20-24s20 9 20 24c0 11 6 17 5 29-1 9-6 12-7 20-4-3-6-2-9 4-3-5-6-5-9 2-3-7-6-7-9-2-3-6-5-7-9-4-1-8-6-11-7-20-1-12 5-18 5-29z" fill="url(#melena)" />
        <path d="M412 66c-2 16-7 26-5 42 1 6 3 8 3 12M421 57c-1 20-5 34-3 50 1 7 2 9 1 14M430 57c1 20 5 34 3 50-1 7-1 9 0 14M439 67c2 15 7 25 5 41-1 6-3 8-3 12" stroke="#a685f5" strokeWidth="1.4" strokeLinecap="round" fill="none" opacity=".75" />
        <path d="M411 62c4-7 10-9 17-8" stroke="#d9c9ff" strokeWidth="2.4" strokeLinecap="round" fill="none" opacity=".8" />
        <g transform="translate(441 64)" fill="#a9c0ff"><circle cy="-4" r="3" /><circle cx="3.8" cy="-1.200" r="3" /><circle cx="2.400" cy="3.200" r="3" /><circle cx="-2.400" cy="3.200" r="3" /><circle cx="-3.800" cy="-1.200" r="3" /><circle r="2.200" fill="#fff" /></g>
      </g>
      <path d="M397 110c10 12 22 18 42 17" stroke="#3158d8" strokeWidth="11" strokeLinecap="round" fill="none" />
      <circle cx="443" cy="127" r="5" fill="#8f6bc4" />
    </g>
    <g className="suspiros">{[0, 1, 2, 3].map(i => <path key={i} d="M0 9C-15-2-8-12 0-4 8-12 15-2 0 9" fill={i % 2 ? '#8fb0ff' : '#c49bff'} style={{ '--x': `${[-16, 14, -4, 24][i]}px`, animationDelay: `${i * 1.1}s` }} />)}</g>
    <g stroke="#6f56e0" strokeWidth="2" strokeLinecap="round" fill="none">
      <path d="M318 148q-3-10-9-13M320 148q0-10 3-16M478 145q3-9 9-12M476 145q-1-10-5-14M250 162q-2-8-7-11M560 160q2-8 7-11" />
    </g>
    <g fill="#c9b0ff"><circle cx="309" cy="134" r="3" /><circle cx="323" cy="131" r="2.500" /><circle cx="487" cy="132" r="3" /><circle cx="243" cy="150" r="2.500" /><circle cx="567" cy="148" r="2.500" /></g>
  </svg>
)

const Portada = () => {
  const [llena, setLlena] = useState(false)
  const luna = useRef(null)
  const tocar = () => {
    corazonesDesde(luna.current, llena ? 24 : 60)
    ;[0, 2, 4, 7].forEach((n, i) => setTimeout(() => nota(n), i * 170))
    setLlena(true)
  }
  return (
    <header className={`portada ${llena ? 'portada--llena' : ''}`}>
      <div className="portada__texto">
        <h1>{portada.para}</h1>
        <p className="portada__lema">{portada.lema}</p>
        <p className="portada__nombres"><span>{ella}</span><svg viewBox="-12 -12 24 24" aria-label="y"><path d="M0 9C-16-3-9-13 0-5 9-13 16-3 0 9" /></svg><span>{el}</span></p>
      </div>
      <button className="portada__luna" ref={luna} onClick={tocar} aria-label={portada.boton}><Luna fase={llena ? 1 : 0.2} /></button>
      <div className="portada__pie" aria-live="polite">
        {llena ? <p key="t" className="portada__dice">{portada.texto}</p> : <p key="b" className="portada__guia">{portada.boton}</p>}
      </div>
      <Pareja />
      <svg className="portada__baja" viewBox="-12 -8 24 16" aria-hidden="true"><path d="M-8-4L0 4 8-4" /></svg>
    </header>
  )
}

export default Portada
