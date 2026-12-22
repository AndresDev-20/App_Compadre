'use client'
import { useEffect, useState } from 'react'
import { contador, inicio } from '@/historia'
import Aparece from './Aparece'

const dos = (n) => String(n).padStart(2, '0')

const Contador = () => {
  const [ahora, setAhora] = useState(null)
  useEffect(() => {
    setAhora(Date.now())
    const id = setInterval(() => setAhora(Date.now()), 1000)
    return () => clearInterval(id)
  }, [])
  const s = ahora ? Math.max(0, Math.floor((ahora - inicio) / 1000)) : 0
  const dias = Math.floor(s / 86400)
  return (
    <section className="tramo contador">
      <Aparece>
        <p className="contador__antes">{contador.antes}</p>
        <h2>{contador.titulo}</h2>
      </Aparece>
      <Aparece className="orbita" retraso={150}>
        <svg viewBox="-150 -150 300 300" aria-hidden="true">
          <circle r="132" className="orbita__linea" />
          <circle r="132" className="orbita__avance" pathLength="60" strokeDasharray={`${s % 60} 60`} transform="rotate(-90)" />
          {Array.from({ length: 60 }, (_, i) => <circle key={i} r={i % 5 ? 1 : 2.4} cy="-116" transform={`rotate(${i * 6})`} fill="#cdbcff" opacity={i % 5 ? 0.5 : 1} />)}
          <g className="orbita__luna" style={{ transform: `rotate(${s * 6}deg)` }}><circle cy="-132" r="13" fill="#f1ebff" /><circle cx="-4" cy="-136" r="3" fill="#c3b2f2" /><circle cx="4" cy="-129" r="2.200" fill="#c3b2f2" /></g>
        </svg>
        <p className="orbita__dias"><b>{ahora ? dias : '·'}</b>{dias === 1 ? 'día' : 'días'}</p>
      </Aparece>
      <Aparece como="p" className="contador__reloj" retraso={300}>
        <span><b>{dos(Math.floor(s / 3600) % 24)}</b>horas</span>
        <span><b>{dos(Math.floor(s / 60) % 60)}</b>minutos</span>
        <span><b>{dos(s % 60)}</b>segundos</span>
      </Aparece>
      <Aparece como="p" className="intro" retraso={400}>{contador.texto}</Aparece>
    </section>
  )
}

export default Contador
