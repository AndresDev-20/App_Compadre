'use client'
import { useEffect, useRef, useState } from 'react'

// Muestra su contenido con suavidad cuando llega a la pantalla
const Aparece = ({ como: Tag = 'div', className = '', retraso = 0, children }) => {
  const ref = useRef(null)
  const [visto, setVisto] = useState(false)
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setVisto(true); io.disconnect() }
    }, { rootMargin: '0px 0px -8% 0px' })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [])
  return (
    <Tag ref={ref} className={`aparece ${visto ? 'aparece--si' : ''} ${className}`} style={{ '--retraso': `${retraso}ms` }}>
      {children}
    </Tag>
  )
}

export default Aparece
