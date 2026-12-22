'use client'
import { useRef, useState } from 'react'
import { osos } from '@/historia'
import { corazones, corazonesDesde, nota } from './efectos'
import Aparece from './Aparece'
import { Flor } from './Jardin'
import Oso from './Oso'

const ROSAS = [[30, 286, 92, 0.9, -14], [78, 292, 66, 0.8, -5], [370, 286, 92, 0.9, 14], [322, 292, 66, 0.8, 5], [122, 298, 44, 0.75, -8], [278, 298, 44, 0.75, 8], [200, 300, 34, 0.8, 0]]

// Cada toque los acerca un poquito, hasta que se abrazan
const Osos = () => {
  const [paso, setPaso] = useState(0)
  const caja = useRef(null)
  const fin = osos.pasos.length - 1
  const juntos = paso === fin
  const tocar = () => {
    if (juntos) return corazonesDesde(caja.current, 60)
    nota(paso * 2)
    if (paso + 1 === fin) {
      const r = caja.current.getBoundingClientRect()
      ;[900, 1300, 1800].forEach((ms, i) => setTimeout(() => { nota(5 + i * 2); corazones(r.left + r.width * [0.5, 0.25, 0.75][i], r.top + r.height * 0.4, 55) }, ms))
    }
    setPaso(paso + 1)
  }
  return (
    <section className="tramo osos">
      <Aparece>
        <h2>{osos.titulo}</h2>
        <p className="intro">{osos.intro}</p>
      </Aparece>
      <Aparece retraso={120}>
        <button className={`osos__boton ${juntos ? 'osos__boton--juntos' : ''}`} ref={caja} onClick={tocar} aria-label="Acercar los ositos">
          <svg viewBox="0 0 400 310" aria-hidden="true">
            <ellipse cx="200" cy="286" rx="190" ry="20" fill="#6f56e0" opacity=".45" />
            {juntos && ROSAS.slice(0, 4).map(([x, y, alto, s, r], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><Flor tipo={3} alto={alto} retraso={0.9 + i * 0.2} color={i % 2} /></g>)}
            <g className="osos__uno" style={{ transform: `translate(${88 + paso * 21}px, 205px)` }}><g className="osos__late"><Oso tono="azul" abraza={juntos} regalo={false} /></g></g>
            <g className="osos__dos" style={{ transform: `translate(${312 - paso * 21}px, 205px)` }}><g className="osos__late osos__late--b"><g transform="scale(-1 1)"><Oso tono="morado" mono abraza={juntos} regalo={false} /></g></g></g>
            {juntos && ROSAS.slice(4).map(([x, y, alto, s, r], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><Flor tipo={3} alto={alto} retraso={1.7 + i * 0.2} color={i % 2} /></g>)}
            {juntos && <g transform="translate(200 62)"><path className="latido-c" d="M0 34C-46 4-32-28 0-8 32-28 46 4 0 34z" fill="#a06bff" /></g>}
          </svg>
        </button>
        <p className="corazon__frase osos__frase" aria-live="polite"><span key={paso}>{osos.pasos[paso]}</span></p>
        {juntos && <button className="enlace" onClick={() => setPaso(0)}>Otro abrazo</button>}
      </Aparece>
    </section>
  )
}

export default Osos
