// Dibuja una luna de verdad: relieve, cráteres y luz según la fase (0 nueva, 1 llena)
const N = 320
const suave = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t) }
const hash = (x, y, z) => { const s = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453; return s - Math.floor(s) }
const ruido = (x, y, z) => {
  const i = Math.floor(x), j = Math.floor(y), k = Math.floor(z)
  const f = (t) => t * t * (3 - 2 * t)
  const u = f(x - i), v = f(y - j), w = f(z - k)
  const m = (a, b, t) => a + (b - a) * t
  return m(
    m(m(hash(i, j, k), hash(i + 1, j, k), u), m(hash(i, j + 1, k), hash(i + 1, j + 1, k), u), v),
    m(m(hash(i, j, k + 1), hash(i + 1, j, k + 1), u), m(hash(i, j + 1, k + 1), hash(i + 1, j + 1, k + 1), u), v), w)
}
const capas = (x, y, z, n) => { let s = 0, a = 0.5; for (let i = 0; i < n; i++) { s += a * ruido(x, y, z); x *= 2.03; y *= 2.03; z *= 2.03; a /= 2 } return s }

let mapa
const crearMapa = () => {
  const alto = new Float32Array(N * N)
  const tono = new Float32Array(N * N)
  const crateres = Array.from({ length: 85 }, (_, i) => {
    const a = hash(i, 3, 1) * 6.283
    const r = Math.sqrt(hash(i, 7, 2)) * 0.97
    const g = hash(i, 11, 5)
    return [Math.cos(a) * r, Math.sin(a) * r, Math.sqrt(1 - r * r), 0.022 + 0.12 * g * g * g * g * g]
  })
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const x = (i + 0.5) / N * 2 - 1, y = (j + 0.5) / N * 2 - 1
    const r2 = x * x + y * y
    if (r2 > 1) continue
    const z = Math.sqrt(1 - r2)
    let h = capas(x * 7 + 9, y * 7 + 4, z * 7, 4) * 0.03
    let t = 1 - 0.36 * suave(0.42, 0.6, capas(x * 1.7 + 3.2, y * 1.7 + 8.1, z * 1.7 + 1, 4)) + (capas(x * 11, y * 11, z * 11 + 5, 3) - 0.45) * 0.22
    for (const [cx, cy, cz, cr] of crateres) {
      const dx = x - cx, dy = y - cy, dz = z - cz
      const d2 = dx * dx + dy * dy + dz * dz
      if (d2 > cr * cr * 4) continue
      const d = Math.sqrt(d2) / cr
      if (d < 1) { h += cr * 0.24 * (d * d - 1); t -= 0.07 * (1 - d) }
      const b = (d - 1) / 0.22
      h += cr * 0.085 * Math.exp(-b * b)
      t += 0.09 * Math.exp(-b * b) * Math.min(1, cr * 14)
    }
    alto[j * N + i] = h
    tono[j * N + i] = t
  }
  return { alto, tono }
}

export const pintarLuna = (lienzo, fase) => {
  mapa ||= crearMapa()
  if (lienzo.width !== N) lienzo.width = lienzo.height = N
  const c = lienzo.getContext('2d')
  const img = lienzo._img ||= c.createImageData(N, N)
  const px = img.data
  const { alto, tono } = mapa
  const a = (1 - fase) * Math.PI
  let lx = Math.sin(a) + 0.2 * fase, ly = -0.22 * fase - 0.08, lz = Math.cos(a)
  const l = Math.hypot(lx, ly, lz)
  lx /= l; ly /= l; lz /= l
  for (let j = 0; j < N; j++) {
    const y = (j + 0.5) / N * 2 - 1
    for (let i = 0; i < N; i++) {
      const x = (i + 0.5) / N * 2 - 1
      const r2 = x * x + y * y
      const o = (j * N + i) * 4
      if (r2 >= 1) { px[o + 3] = 0; continue }
      const z = Math.sqrt(1 - r2)
      const k = j * N + i
      const gx = r2 < 0.96 ? (alto[k + 1] - alto[k - 1]) * N / 4 : 0
      const gy = r2 < 0.96 ? (alto[k + N] - alto[k - N]) * N / 4 : 0
      const luz = Math.max(0, (x - gx) * lx + (y - gy) * ly + z * lz) / Math.sqrt(1 + gx * gx + gy * gy)
      const s = Math.min(1.12, Math.pow(luz, 0.6) * 1.13) * tono[k]
      px[o] = 30 + s * 208
      px[o + 1] = 22 + s * 204
      px[o + 2] = 84 + s * 178
      px[o + 3] = Math.min(255, (1 - Math.sqrt(r2)) * N * 127)
    }
  }
  c.putImageData(img, 0, 0)
}
