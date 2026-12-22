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

// El "pum" suave de los fuegos artificiales
let ruido
export const trueno = () => {
  try {
    audio ||= new (window.AudioContext || window.webkitAudioContext)()
    if (!ruido) {
      ruido = audio.createBuffer(1, audio.sampleRate * 0.7, audio.sampleRate)
      const d = ruido.getChannelData(0)
      for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length) ** 3
    }
    const s = audio.createBufferSource()
    const f = audio.createBiquadFilter()
    const g = audio.createGain()
    s.buffer = ruido
    f.type = 'lowpass'
    f.frequency.value = 420
    g.gain.value = 0.22
    s.connect(f).connect(g).connect(audio.destination)
    s.start()
  } catch { /* sin sonido también funciona */ }
}
