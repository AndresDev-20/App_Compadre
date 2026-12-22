'use client'
import { useEffect, useRef, useState } from 'react'
import { chat } from '@/historia'
import { corazonesDesde } from './efectos'
import Aparece from './Aparece'

// Él escribe, se arrepiente, borra… y al final se atreve
const Chat = () => {
  const [mensajes, setMensajes] = useState([])
  const [texto, setTexto] = useState('')
  const [borrando, setBorrando] = useState(false)
  const [turno, setTurno] = useState(-1) // -1: aún no lo ha visto
  const [espera, setEspera] = useState(false)
  const movil = useRef(null)
  const lista = useRef(null)

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setTurno(t => (t < 0 ? 0 : t)); io.disconnect() }
    }, { threshold: 0.45 })
    io.observe(movil.current)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (turno < 0) return
    let vivo = true
    const pausa = (ms) => new Promise((ok, no) => setTimeout(() => (vivo ? ok() : no()), ms))
    const letras = (t) => [...t]
    const escribir = async (t) => {
      for (let i = 1; i <= letras(t).length; i++) { setTexto(letras(t).slice(0, i).join('')); await pausa(38 + Math.random() * 45) }
    }
    const correr = async () => {
      const { borra, envia } = chat.turnos[turno]
      await pausa(700)
      for (const b of borra) {
        await escribir(b)
        await pausa(1000)
        setBorrando(true)
        for (let i = letras(b).length; i >= 0; i--) { setTexto(letras(b).slice(0, i).join('')); await pausa(20) }
        setBorrando(false)
        await pausa(500)
      }
      for (const m of envia) {
        await escribir(m)
        await pausa(450)
        setTexto('')
        setMensajes(l => [...l, { de: 'el', texto: m }])
        await pausa(650)
      }
      if (turno === chat.turnos.length - 1) corazonesDesde(movil.current, 60)
      setEspera(true)
    }
    correr().catch(() => {})
    return () => { vivo = false }
  }, [turno])

  useEffect(() => { lista.current.scrollTo({ top: lista.current.scrollHeight, behavior: 'smooth' }) }, [mensajes, espera])

  const { responde } = chat.turnos[Math.max(0, turno)]
  const seguir = () => {
    setEspera(false)
    if (responde) { setMensajes(l => [...l, { de: 'ella', texto: responde }]); setTurno(turno + 1) }
    else { setMensajes([]); setTurno(-1); setTimeout(() => setTurno(0), 50) }
  }

  return (
    <section className="tramo chat">
      <Aparece>
        <h2>{chat.titulo}</h2>
        <p className="intro">{chat.intro}</p>
      </Aparece>
      <Aparece className="movil__marco" retraso={150}>
        <div className="movil" ref={movil}>
          <div className="movil__cabeza">
            <span className="movil__foto" aria-hidden="true">M</span>
            <p><b>{chat.contacto}</b><small>{chat.estado}</small></p>
          </div>
          <div className="movil__lista" ref={lista} aria-live="polite">
            {mensajes.map((m, i) => <p key={i} className={`globo globo--${m.de}`}>{m.texto}</p>)}
          </div>
          <div className={`movil__campo ${borrando ? 'movil__campo--borra' : ''}`} aria-hidden="true">
            <span>{texto || <i>Mensaje</i>}<b className="cursor" /></span>
            <svg viewBox="-14 -14 28 28"><path d="M-8-8L10 0-8 8-5 0z" /></svg>
          </div>
          <div className="movil__responde">
            <button className="boton boton--chico" onClick={seguir} disabled={!espera} style={{ visibility: espera ? 'visible' : 'hidden' }}>{responde || chat.otra}</button>
          </div>
        </div>
        <p className="movil__nota">{chat.nota}</p>
      </Aparece>
    </section>
  )
}

export default Chat
