'use client'
import { useEffect, useRef, useState } from 'react'
import { pocoAPoco } from '@/historia'
import { corazonesDesde } from './efectos'
import Luna from './Luna'

// Mientras ella baja, la luna se llena de 0 a 100 %
const PocoAPoco = () => {
  const { titulo, fases } = pocoAPoco
  const zona = useRef(null)
  const luna = useRef(null)
  const lleno = useRef(false)
  const [p, setP] = useState(0)

  useEffect(() => {
    const medir = () => {
      const r = zona.current.getBoundingClientRect()
      // Deja un respiro al principio y al final para alcanzar a leer
      const k = (-r.top / (r.height - window.innerHeight) - 0.06) / 0.8
      const v = Math.round(Math.min(1, Math.max(0, k)) * 100) / 100
      setP(v)
      if (v === 1 && !lleno.current) { lleno.current = true; corazonesDesde(luna.current, 80) }
      if (v < 0.8) lleno.current = false
    }
    medir()
    window.addEventListener('scroll', medir, { passive: true })
    window.addEventListener('resize', medir)
    return () => { window.removeEventListener('scroll', medir); window.removeEventListener('resize', medir) }
  }, [])

  const cual = p === 1 ? fases.length - 1 : Math.min(fases.length - 2, Math.floor(p * (fases.length - 1) + 0.12))
  return (
    <section className="poco" ref={zona}>
      <div className="poco__fijo">
        <h2>{titulo}</h2>
        <div className="poco__luna" ref={luna}>
          <Luna fase={p} />
          <span className="poco__cuanto" aria-hidden="true">{Math.round(p * 100)}<small>%</small></span>
        </div>
        <ol className="poco__fases">
          {fases.map((f, i) => (
            <li key={f.cuanto} className={i === cual ? 'activa' : i < cual ? 'pasada' : ''}>
              <h3>{f.titulo}</h3>
              <p>{f.texto}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export default PocoAPoco
