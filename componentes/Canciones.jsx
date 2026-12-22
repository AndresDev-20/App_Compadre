'use client'
import { canciones, musica as textos } from '@/historia'
import Aparece from './Aparece'
import Oso from './Oso'

const TONOS = [['#b79aff', '#dccbff', '#5b2fd0'], ['#8fb0ff', '#d3e0ff', '#2747c4'], ['#c7a4ff', '#a9c0ff', '#7a3dff'], ['#7f9bff', '#c9b0ff', '#3a2aa8']]

const Rollo = ({ x }) => (
  <g transform={`translate(${x} 82)`}>
    <circle r="17" fill="#f6f2ff" />
    <g className="casete__rollo"><circle r="17" fill="none" /><path d="M0-14V-7M0 14V7M-12.100-7L-6-3.500M12.100 7L6 3.500M-12.100 7L-6 3.500M12.100-7L6-3.500" stroke="#5b34c9" strokeWidth="3.500" strokeLinecap="round" /></g>
    <circle r="6" fill="#1d1160" />
  </g>
)

const Casete = ({ c, i }) => {
  const [a, b, d] = TONOS[i % TONOS.length]
  return (
    <svg viewBox="0 0 240 152" className="casete__dibujo" aria-hidden="true">
      <defs>
        <linearGradient id={`k${i}`} x2=".3" y2="1"><stop offset="0" stopColor="#fff" /><stop offset=".25" stopColor={a} /><stop offset="1" stopColor={d} /></linearGradient>
        <linearGradient id={`l${i}`} x2="1"><stop offset="0" stopColor={a} /><stop offset="1" stopColor={b} /></linearGradient>
      </defs>
      <rect x="2" y="2" width="236" height="148" rx="14" fill={`url(#k${i})`} />
      <rect x="16" y="13" width="208" height="101" rx="9" fill="#fbf9ff" />
      <path d="M16 54H224V105a9 9 0 0 1-9 9H25a9 9 0 0 1-9-9z" fill={`url(#l${i})`} />
      <path d="M16 54H224M16 60H224" stroke="#fbf9ff" strokeWidth="2" />
      <text x="120" y="43" textAnchor="middle" style={{ fontSize: c.titulo.length > 20 ? 17 : c.titulo.length > 14 ? 21 : 26 }}>{c.titulo}</text>
      <rect x="55" y="62" width="130" height="40" rx="20" fill="#1d1160" />
      <rect x="98" y="69" width="44" height="26" rx="4" fill="#4b38b0" />
      <Rollo x={78} /><Rollo x={162} />
      <path d="M48 150l9-25h126l9 25z" fill="#000" opacity=".13" />
      <g fill="#1d1160" opacity=".55"><circle cx="82" cy="139" r="4" /><circle cx="158" cy="139" r="4" /><circle cx="12" cy="12" r="2.500" /><circle cx="228" cy="12" r="2.500" /><circle cx="12" cy="140" r="2.500" /><circle cx="228" cy="140" r="2.500" /></g>
    </svg>
  )
}

const ICONOS = { atras: 'M-7-7H-4V7H-7zM8-7L-3 0 8 7z', sigue: 'M7-7H4V7H7zM-8-7L3 0-8 7z', suena: 'M-5-7H-1.500V7H-5zM1.500-7H5V7H1.500z', para: 'M-5-8L8 0-5 8z' }
const Perilla = ({ icono, ...props }) => (
  <button className="perilla" {...props}><svg viewBox="-12 -12 24 24" aria-hidden="true"><path d={ICONOS[icono]} /></svg></button>
)

const Canciones = ({ musica }) => {
  const { caja, empezo, actual, sonando, falla, poner, alternar } = musica
  const n = canciones.length
  const c = canciones[actual]
  return (
    <section className="tramo canciones" id="canciones">
      <Aparece>
        <h2>{textos.titulo}</h2>
        <p className="intro">{textos.intro}</p>
      </Aparece>
      <Aparece className="tele">
        <svg className="tele__antena" viewBox="0 0 200 70" aria-hidden="true">
          <path d="M100 68L48 14M100 68L152 14" stroke="#d9c9ff" strokeWidth="3" strokeLinecap="round" />
          <path d="M48 20C32 8 40-2 48 6 56-2 64 8 48 20M152 20c-16-12-8-22 0-14 8-8 16 2 0 14" fill="#a06bff" /><ellipse cx="100" cy="68" rx="26" ry="9" fill="#7a5cf0" />
        </svg>
        <svg className={`tele__oso ${sonando ? 'tele__oso--baila' : ''}`} viewBox="-65 -90 130 172" aria-hidden="true"><Oso tono="azul" /></svg>
        <svg className={`tele__oso tele__oso--b ${sonando ? 'tele__oso--baila' : ''}`} viewBox="-65 -90 130 172" aria-hidden="true"><Oso tono="morado" mono /></svg>
        <div className={`tele__mueble ${sonando ? 'tele__mueble--suena' : ''}`}>
          {sonando && ['♪', '♥', '♫', '♥', '♪'].map((x, i) => <span key={i} className="notica" style={{ '--i': i }} aria-hidden="true">{x}</span>)}
          <div className="tele__pantalla">
            <div className="tele__video" ref={caja} />
            {!empezo && <button className="tele__apagada" onClick={() => alternar()}><svg viewBox="-12 -12 24 24" aria-hidden="true"><path d="M0 10C-19-5-10-16 0-7 10-16 19-5 0 10" /></svg>{textos.prender}</button>}
          </div>
          <div className="tele__botones">
            <p aria-live="polite"><b>{c.titulo}</b><span>{c.artista}</span></p>
            <Perilla icono="atras" onClick={() => poner((actual + n - 1) % n)} aria-label="Canción anterior" />
            <Perilla icono={sonando ? 'suena' : 'para'} onClick={() => alternar()} aria-label={sonando ? 'Pausar' : 'Escuchar'} />
            <Perilla icono="sigue" onClick={() => poner((actual + 1) % n)} aria-label="Canción siguiente" />
          </div>
        </div>
      </Aparece>
      {falla !== null && (
        <p className="canciones__falla">
          “{canciones[falla].titulo}” no se deja abrir aquí. <a href={`https://www.youtube.com/watch?v=${canciones[falla].youtube}`} target="_blank" rel="noreferrer">Escúchala en YouTube</a>
        </p>
      )}
      <p className="estante__guia">{textos.guia}</p>
      <div className="estante" tabIndex={0} role="group" aria-label="Casetes">
        {canciones.map((x, i) => {
          const suena = sonando && actual === i
          return (
            <button key={x.youtube} className={`casete ${suena ? 'casete--suena' : ''}`} onClick={() => alternar(i)} aria-label={`${suena ? 'Pausar' : 'Escuchar'} ${x.titulo}, de ${x.artista}`}>
              <Casete c={x} i={i} />
              <span>{x.artista}</span>
              <em>{x.nota}</em>
            </button>
          )
        })}
      </div>
    </section>
  )
}

export default Canciones
