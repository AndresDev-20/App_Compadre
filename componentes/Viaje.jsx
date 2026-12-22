'use client'
import { useEffect, useRef, useState } from 'react'
import { viaje } from '@/historia'
import { corazones, nota, sinMovimiento } from './efectos'
import Aparece from './Aparece'
import Escena, { FIN, PASOS, Puerta } from './Escena'
import Familia from './Familia'
import Fuegos from './Fuegos'
import Luna from './Luna'

const Degradados = () => (
  <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
    <defs>
      <linearGradient id="nave" x2="1"><stop offset="0" stopColor="#fff" /><stop offset=".55" stopColor="#e6dcff" /><stop offset="1" stopColor="#8f7ad8" /></linearGradient>
      <linearGradient id="punta" x2="1"><stop offset="0" stopColor="#a97bff" /><stop offset="1" stopColor="#4b1fae" /></linearGradient>
      <linearGradient id="aleta" x2="1"><stop offset="0" stopColor="#6b93ff" /><stop offset="1" stopColor="#1f3fb8" /></linearGradient>
      <radialGradient id="vidrio" cx=".35" cy=".3" r=".9"><stop offset="0" stopColor="#bcd0ff" /><stop offset=".5" stopColor="#3b56cf" /><stop offset="1" stopColor="#150c4a" /></radialGradient>
      <linearGradient id="fuego" x2="0" y2="1"><stop offset="0" stopColor="#fff" /><stop offset=".35" stopColor="#9fc0ff" /><stop offset="1" stopColor="#7a3dff" stopOpacity="0" /></linearGradient>
      <radialGradient id="traje" cx=".35" cy=".25" r=".9"><stop offset="0" stopColor="#fff" /><stop offset=".6" stopColor="#ece4ff" /><stop offset="1" stopColor="#a493de" /></radialGradient>
      <linearGradient id="suelo" x2="0" y2="1"><stop offset="0" stopColor="#efe8ff" /><stop offset=".25" stopColor="#c3b4f0" /><stop offset="1" stopColor="#5a47a8" /></linearGradient>
      <radialGradient id="tierra" cx=".3" cy=".3" r=".85"><stop offset="0" stopColor="#a9d0ff" /><stop offset=".5" stopColor="#3b72f0" /><stop offset="1" stopColor="#12104d" /></radialGradient>
      <clipPath id="tierra-c"><circle r="46" /></clipPath>
      <clipPath id="ventana"><circle cy="-14" r="15" /></clipPath>
    </defs>
  </svg>
)

const Nave = ({ prendida, vacia }) => (
  <>
    {prendida && <path className="fuego" d="M-15 60Q-20 90 0 140 20 90 15 60z" fill="url(#fuego)" />}
    <path d="M-24 22C-44 34-46 56-44 74L-20 58zM24 22C44 34 46 56 44 74L20 58z" fill="url(#aleta)" />
    <path d="M0-84C34-52 34 8 20 60H-20C-34 8-34-52 0-84z" fill="url(#nave)" />
    <path d="M0-84C15-70 23-54 26.500-38H-26.500C-23-54-15-70 0-84z" fill="url(#punta)" />
    <path d="M-26 28Q0 36 26 28L24.500 38Q0 46-24.500 38z" fill="#7a4df0" />
    <circle cy="-14" r="19" fill="#5b34c9" /><circle cy="-14" r="15" fill="url(#vidrio)" />
    {!vacia && <g clipPath="url(#ventana)">
      <circle cx="-6" cy="-10" r="5.500" fill="#e9c9b8" /><path d="M-12-11c0-9 12-9 12 0-4-3-8-3-12 0z" fill="#1c1145" /><rect x="-13" y="-4" width="13" height="12" rx="5" fill="#4f7bff" />
      <path d="M1-8c0-11 12-11 12 0l1 12H0z" fill="#1c1145" /><circle cx="7" cy="-9" r="5" fill="#e9c9b8" /><path d="M1.500-11c1-6 10-6 11 0-4-2-8-2-11 0z" fill="#1c1145" /><rect x="1" y="-4" width="12" height="12" rx="5" fill="#b48bff" />
    </g>}
    <path d="M-10-22Q-5-27 1-27" stroke="#fff" strokeWidth="2" strokeLinecap="round" fill="none" opacity=".8" />
    <rect x="-13" y="58" width="26" height="8" rx="3" fill="#2a1a7a" />
  </>
)

const Tierra = () => (
    <svg viewBox="-62 -62 124 124" aria-hidden="true">
      <circle r="60" fill="#5f8dff" opacity=".16" /><circle r="46" fill="url(#tierra)" />
      <g clipPath="url(#tierra-c)" fill="#8f7bf0" opacity=".85"><path d="M-30-34c16-8 28 0 22 10s-8 8-4 16 12 10 8 22-14 14-16 2-12-12-16-26-6-18 6-24zM14-30c12-4 26 4 28 14s-10 12-16 8-18-18-12-22zM20 8c10-4 20 2 16 14s-14 14-18 6-6-16 2-20z" /></g>
      <path d="M-34-12Q-10-20 16-10M-20 24Q6 16 34 24" stroke="#fff" strokeWidth="4" strokeLinecap="round" fill="none" opacity=".55" />
    </svg>
)

const Alunizaje = ({ familia, paso }) => (
  <svg className={`alunizaje paso--${paso}`} viewBox="0 0 800 420" aria-hidden="true">
    <path d="M-2600 262H0C120 236 200 268 320 248S560 230 800 262H3400V421H-2600z" fill="#7d69c9" />
    <path d="M-2600 306H0C160 284 280 300 420 296S660 282 800 304H3400V421H-2600z" fill="url(#suelo)" />
    <g><ellipse cx="270" cy="362" rx="46" ry="11" fill="#6a56b8" /><ellipse cx="272" cy="366" rx="40" ry="7" fill="#a999e2" /><ellipse cx="560" cy="386" rx="60" ry="13" fill="#5a47a8" /><ellipse cx="563" cy="391" rx="52" ry="8" fill="#9686d6" /><ellipse cx="420" cy="392" rx="24" ry="5" fill="#6a56b8" /><ellipse cx="150" cy="330" rx="34" ry="7" fill="#8a77cf" /><ellipse cx="680" cy="334" rx="40" ry="8" fill="#8a77cf" /></g>
    <ellipse cx="500" cy="322" rx="50" ry="8" fill="#4b3a96" opacity=".5" />
    <g transform="translate(500 250)"><g className="baja"><path d="M-22 56L-36 74M22 56L36 74" stroke="#2a1a7a" strokeWidth="5" strokeLinecap="round" /><Nave vacia /><Puerta /></g></g>
    <g transform="translate(246 330)" className="bandera"><path d="M0 0V-96" stroke="#f4efff" strokeWidth="4" strokeLinecap="round" /><path className="bandera__tela" d="M2-96Q20-104 36-96T68-96V-54Q52-46 36-54T2-54z" fill="#5b34c9" /><text x="35" y="-68" textAnchor="middle">M y A</text></g>
    {familia ? <g transform="translate(400 388) scale(1.5)"><Familia /></g> : <Escena paso={paso} />}
  </svg>
)

const TIEMPOS = { despega: 2600, vuela: 4300, aluniza: 900 }
const SIGUE = { despega: 'vuela', vuela: 'aluniza', aluniza: 'llegada' }

const Viaje = () => {
  const [fase, setFase] = useState('espera') // espera | cuenta | despega | vuela | aluniza | llegada
  const [n, setN] = useState(0)
  const [familia, setFamilia] = useState(false)
  const [paso, setPaso] = useState(0) // en qué parte va la escena de la luna
  const [fiesta, setFiesta] = useState(false)
  const reloj = useRef(0)
  const cerrar = useRef(null)
  const boton = useRef(null)
  const lanzar = useRef(null)
  const abierto = fase !== 'espera'

  useEffect(() => {
    if (fase === 'cuenta') {
      nota(n)
      const id = setTimeout(() => (n < viaje.cuenta.length - 1 ? setN(n + 1) : setFase('despega')), n < 3 ? 850 : 1200)
      return () => clearTimeout(id)
    }
    if (TIEMPOS[fase]) {
      const id = setTimeout(() => setFase(SIGUE[fase]), TIEMPOS[fase])
      return () => clearTimeout(id)
    }
  }, [fase, n])

  const festejar = (x, y, siempre) => {
    lanzar.current?.(x, y, siempre)
    setFiesta(true)
    clearTimeout(reloj.current)
    reloj.current = setTimeout(() => setFiesta(false), 6600)
  }
  useEffect(() => () => clearTimeout(reloj.current), [])

  useEffect(() => {
    if (fase !== 'llegada' || paso === FIN) return
    if (sinMovimiento()) { setPaso(FIN); return }
    const [nombre, dura] = PASOS[paso]
    const ids = [setTimeout(() => setPaso(paso + 1), dura)]
    if (nombre === 'beso') {
      ids.push(setTimeout(() => {
        const r = document.querySelector('.alunizaje').getBoundingClientRect()
        festejar(r.left + r.width * 0.48, r.top + r.height * 0.6, true)
      }, 900))
    }
    return () => ids.forEach(clearTimeout)
  }, [fase, paso])

  useEffect(() => {
    if (!abierto) return
    const volver = boton.current
    const tecla = (e) => {
      if (e.key === 'Escape') setFase('espera')
    }
    document.documentElement.style.overflow = 'hidden'
    cerrar.current.focus()
    window.addEventListener('keydown', tecla)
    return () => {
      document.documentElement.style.overflow = ''
      window.removeEventListener('keydown', tecla)
      volver?.focus({ preventScroll: true })
    }
  }, [abierto])

  const verFamilia = () => {
    setFamilia(true)
    ;[0, 2, 4, 7, 9].forEach((x, i) => setTimeout(() => nota(x), i * 150))
    ;[300, 900, 1600].forEach((ms, i) => setTimeout(() => corazones(innerWidth * [0.5, 0.25, 0.75][i], innerHeight * 0.6, 60), ms))
  }
  const tocarTierra = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    festejar(r.left + r.width / 2, r.top + r.height / 2)
  }
  const arrancar = () => { setN(0); setFamilia(false); setPaso(0); setFiesta(false); setFase('cuenta') }

  return (
    <section className="tramo viaje">
      <Degradados />
      <Luna className="viaje__luna" />
      <Aparece className="viaje__texto">
        <h2>{viaje.titulo}</h2>
        <p className="intro">{viaje.texto}</p>
        <button className="boton" ref={boton} onClick={arrancar}>{viaje.boton}</button>
      </Aparece>
      <svg className="viaje__nave" viewBox="-60 -95 120 180" aria-hidden="true"><Nave /></svg>

      {abierto && (
        <div className={`vuelo vuelo--${fase} ${fiesta ? 'vuelo--fiesta' : ''}`} role="dialog" aria-modal="true" aria-label={viaje.titulo}>
          <div className="vuelo__rayas">{Array.from({ length: 34 }, (_, i) => <i key={i} style={{ left: `${(i * 37.3) % 100}%`, animationDelay: `${-((i * 0.23) % 1)}s`, animationDuration: `${0.5 + (i % 5) * 0.13}s`, height: `${50 + (i % 4) * 34}px` }} />)}</div>
          {fase !== 'llegada' ? (
            <>
              <Luna className="vuelo__luna" />
              <svg className="vuelo__piso" viewBox="0 0 800 200" aria-hidden="true"><path d="M-2600 110H0C160 60 260 100 400 90S660 60 800 104H3400V201H-2600z" fill="#2b3fb4" /><path d="M-2600 150H0C200 126 300 128 400 128s220 4 400 26H3400V201H-2600z" fill="#1f1263" /><rect x="350" y="122" width="100" height="12" rx="4" fill="#6f56e0" /></svg>
              <div className="vuelo__humo">{Array.from({ length: 14 }, (_, i) => <i key={i} style={{ '--x': `${(i - 6.5) * 26}px`, '--s': 0.7 + (i % 4) * 0.35, animationDelay: `${(i % 5) * 0.12}s` }} />)}</div>
              <div className="vuelo__nave"><svg viewBox="-60 -95 120 245" aria-hidden="true"><Nave prendida={fase !== 'cuenta'} /></svg></div>
              {fase === 'cuenta' && <p className={`vuelo__cuenta ${n === 3 ? 'vuelo__cuenta--fin' : ''}`} key={n} aria-live="assertive">{viaje.cuenta[n]}</p>}
              <div className="vuelo__destello" />
            </>
          ) : (
            <>
              {paso < FIN && viaje.escena[PASOS[paso][0]] && <p className="escena__dice" key={paso} aria-live="polite">{viaje.escena[PASOS[paso][0]]}</p>}
              {paso < FIN - 1 && <button className="enlace escena__saltar" onClick={() => setPaso(FIN)}>{viaje.saltar}</button>}
              {paso === FIN && <div className={`vuelo__final ${familia ? 'vuelo__final--ya' : ''}`} aria-live="polite" key={familia ? 'familia' : 'luna'}>
                <h2>{familia ? viaje.secreto.titulo : viaje.llegada}</h2>
                {familia ? <p className="vuelo__frase">{viaje.secreto.texto}</p> : <><p>{viaje.cierre}</p><p className="vuelo__frase">{viaje.frase}</p></>}
                {familia
                  ? <button className="enlace" onClick={() => setFamilia(false)}>{viaje.secreto.volver}</button>
                  : <button className="enlace" onClick={arrancar}>{viaje.otra}</button>}
              </div>}
              <Fuegos lanzar={lanzar} />
              <button className="tierra" onClick={tocarTierra} aria-label={viaje.planeta}><Tierra /></button>
              <Alunizaje familia={familia} paso={PASOS[paso][0]} />
              {!familia && paso === FIN && <button className="secreto" onClick={verFamilia} aria-label="Un corazoncito escondido"><svg viewBox="-12 -12 24 24" aria-hidden="true"><path d="M0 10C-19-5-10-16 0-7 10-16 19-5 0 10" /></svg></button>}
            </>
          )}
          <button className="vuelo__cerrar" ref={cerrar} onClick={() => setFase('espera')} aria-label="Volver a la Tierra"><svg viewBox="-12 -12 24 24" aria-hidden="true"><path d="M-6-6L6 6M6-6L-6 6" /></svg></button>
        </div>
      )}
    </section>
  )
}

export default Viaje
