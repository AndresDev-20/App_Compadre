'use client'
import { useEffect, useRef } from 'react'
import { sinMovimiento } from './efectos'
import { pintarLuna } from './lunaDibujo'

// La luz pasa suavemente de una fase a la otra
const Luna = ({ fase = 1, className = '' }) => {
  const caja = useRef(null)
  const lienzo = useRef(null)
  const va = useRef(null)

  useEffect(() => {
    let raf, previo = performance.now()
    const poner = (f) => {
      va.current = f
      pintarLuna(lienzo.current, f)
      caja.current.style.setProperty('--luz', f.toFixed(3))
    }
    const paso = (t) => {
      const falta = fase - va.current
      if (Math.abs(falta) < 0.004) return poner(fase)
      poner(va.current + falta * (1 - Math.exp(-Math.max(0, t - previo) / 260)))
      previo = t
      raf = requestAnimationFrame(paso)
    }
    if (va.current === null || sinMovimiento()) poner(fase)
    else raf = requestAnimationFrame(paso)
    return () => cancelAnimationFrame(raf)
  }, [fase])

  return <span ref={caja} className={`luna ${className}`} aria-hidden="true"><canvas ref={lienzo} /></span>
}

export default Luna
