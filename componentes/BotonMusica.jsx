'use client'
import { useEffect, useState } from 'react'
import { canciones, musica as textos } from '@/historia'

// Botoncito que la acompaña por toda la página; se esconde cuando ya se ve el televisor
const BotonMusica = ({ musica }) => {
  const { actual, sonando, empezo, alternar, poner } = musica
  const [enTele, setEnTele] = useState(false)
  const [espera, setEspera] = useState(true)
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setEnTele(e.isIntersecting))
    io.observe(document.getElementById('canciones'))
    const id = setTimeout(() => setEspera(false), 6000)
    return () => { io.disconnect(); clearTimeout(id) }
  }, [])
  // Si el celular no dejó sonar sola la canción, la lleva al televisor para tocarla allá
  const bloqueada = !empezo && !espera
  const tocar = () => {
    if (bloqueada) return document.getElementById('canciones').scrollIntoView({ behavior: 'smooth' })
    alternar()
  }
  return (
    <div className={`mini ${enTele ? 'mini--oculto' : ''}`} inert={enTele}>
      <button className={`mini__boton ${sonando ? 'mini__boton--suena' : ''}`} onClick={tocar} aria-label={bloqueada ? textos.ayuda : sonando ? 'Pausar la canción' : 'Escuchar la canción'}>
        <svg viewBox="-12 -12 24 24" aria-hidden="true"><path d={sonando ? 'M-6-7H-2V7H-6zM2-7H6V7H2z' : 'M-5-8L8 0-5 8z'} /></svg>
      </button>
      <span className="mini__titulo">{bloqueada ? textos.ayuda : canciones[actual].titulo}</span>
      {empezo && <button className="mini__sigue" onClick={() => poner((actual + 1) % canciones.length)} aria-label="Canción siguiente"><svg viewBox="-12 -12 24 24" aria-hidden="true"><path d="M7-7H4V7H7zM-8-7L3 0-8 7z" /></svg></button>}
    </div>
  )
}

export default BotonMusica
