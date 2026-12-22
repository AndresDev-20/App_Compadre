import { useCallback, useEffect, useRef, useState } from 'react'
import { canciones } from '@/historia'

let api
const cargarApi = () => (api ||= new Promise((ok) => {
  if (window.YT?.Player) return ok(window.YT)
  window.onYouTubeIframeAPIReady = () => ok(window.YT)
  const s = document.createElement('script')
  s.src = 'https://www.youtube.com/iframe_api'
  document.head.append(s)
}))

// Un solo reproductor de YouTube para todas las canciones
export const useMusica = () => {
  const caja = useRef(null)
  const player = useRef(null)
  const listo = useRef(false)
  const pendiente = useRef(false)
  const [actual, setActual] = useState(0)
  const [sonando, setSonando] = useState(false)
  const [empezo, setEmpezo] = useState(false)
  const [falla, setFalla] = useState(null) // índice de la que no se pudo abrir
  const indice = useRef(0)
  const fallas = useRef(0)

  const poner = useCallback((i) => {
    const cambia = i !== indice.current
    indice.current = i
    setActual(i)
    setFalla(null)
    if (!listo.current) { pendiente.current = true; return }
    if (cambia) player.current.loadVideoById(canciones[i].youtube)
    else player.current.playVideo()
  }, [])

  useEffect(() => {
    let vivo = true
    const div = document.createElement('div')
    const cont = caja.current
    cont.append(div)
    cargarApi().then((YT) => {
      if (!vivo) return
      player.current = new YT.Player(div, {
        host: 'https://www.youtube-nocookie.com',
        videoId: canciones[0].youtube,
        playerVars: { playsinline: 1, rel: 0 },
        events: {
          onReady: () => {
            if (!vivo) return
            listo.current = true
            if (!pendiente.current) return
            if (indice.current) player.current.loadVideoById(canciones[indice.current].youtube)
            else player.current.playVideo()
          },
          onStateChange: ({ data }) => {
            if (!vivo) return
            setSonando(data === 1 || data === 3)
            if (data === 1) { setEmpezo(true); fallas.current = 0 }
            if (data === 0) poner((indice.current + 1) % canciones.length)
          },
          onError: () => {
            if (!vivo) return
            // Si YouTube no deja abrir una, avisa y sigue con la próxima
            const mala = indice.current
            if (++fallas.current < canciones.length) poner((mala + 1) % canciones.length)
            else setSonando(false)
            setFalla(mala)
          },
        },
      })
    })
    return () => {
      vivo = false
      listo.current = false
      player.current?.destroy?.()
      cont.replaceChildren()
    }
  }, [poner])

  const alternar = (i = indice.current) => {
    if (sonando && i === indice.current) player.current.pauseVideo()
    else poner(i)
  }

  return { caja, empezo, actual, sonando, falla, poner, alternar }
}
