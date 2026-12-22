import { useEffect, useState } from 'react'

// Recuerda si ya ganó el juego, para no repetirlo al volver
export const useGanado = (id) => {
  const clave = `luna-mariana-${id}`
  const [ganado, setGanado] = useState(false)
  useEffect(() => {
    try { if (localStorage.getItem(clave) === 'si') setGanado(true) } catch { /* modo privado */ }
  }, [clave])
  const guardar = (v) => {
    try { v ? localStorage.setItem(clave, 'si') : localStorage.removeItem(clave) } catch { /* modo privado */ }
    setGanado(v)
  }
  return [ganado, () => guardar(true), () => guardar(false)]
}
