export const sinMovimiento = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Corazones que saltan desde un punto de la pantalla
export const corazones = (x, y, cantidad = 24) =>
  window.dispatchEvent(new CustomEvent('corazones', { detail: { x, y, cantidad } }))

export const corazonesDesde = (el, cantidad) => {
  const r = el.getBoundingClientRect()
  corazones(r.left + r.width / 2, r.top + r.height / 2, cantidad)
}

// Notas de cajita de música para las estrellas
let audio
const NOTAS = [523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.66, 1318.51, 1567.98, 1760]
export const nota = (i) => {
  try {
    audio ||= new (window.AudioContext || window.webkitAudioContext)()
    audio.resume()
    const t = audio.currentTime
    ;[[1, 0.12], [3, 0.03]].forEach(([mult, vol]) => {
      const o = audio.createOscillator()
      const g = audio.createGain()
      o.frequency.value = NOTAS[i % NOTAS.length] * mult
      g.gain.setValueAtTime(0, t)
      g.gain.linearRampToValueAtTime(vol, t + 0.01)
      g.gain.exponentialRampToValueAtTime(0.0001, t + 1.6)
      o.connect(g).connect(audio.destination)
      o.start(t)
      o.stop(t + 1.7)
    })
  } catch { /* sin sonido también funciona */ }
}
