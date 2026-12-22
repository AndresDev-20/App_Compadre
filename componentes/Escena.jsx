// Lo que pasa al llegar a la luna: bajan juntos, él corre, se cae, llora, y ella lo levanta con un beso.
// Cada paso dura lo que dice aquí (en milisegundos); los textos están en historia.js
export const PASOS = [
  ['aterriza', 2300], ['abre', 900], ['baja', 2700], ['corre', 1700], ['cae', 1000], ['llora', 2700],
  ['ayuda', 1500], ['levanta', 1700], ['abraza', 2300], ['beso', 6200], ['fin', 0],
]
export const FIN = PASOS.length - 1

const PIEL = '#f0c7ac'
const PELO = '#2a1748'
const espejo = (d) => `scale(${d} 1)`

const Brazo = ({ d }) => (
  <g fill="none" strokeLinecap="round"><path d={d} stroke="#a997de" strokeWidth="10.500" /><path d={d} stroke="#f6f1ff" strokeWidth="8" /></g>
)
// Dibujados hacia la derecha; para ella se voltean
const BRAZOS = {
  abajo: ['M-14-53Q-22-44-21-33', 'M14-53Q22-44 21-33'],
  arriba: ['M-14-53Q-29-62-31-79', 'M14-53Q29-62 31-79'],
  suelo: ['M-14-53Q-27-52-34-60', 'M14-53Q27-52 34-60'],
  mano: ['M-14-53Q-22-44-21-33', 'M14-53Q27-50 35-42'],
  abraza: ['M-13-50Q-4-37 17-38', 'M13-53Q24-46 33-46'],
}

const Cara = ({ tipo }) => {
  const linea = { stroke: PELO, strokeWidth: 1.9, fill: 'none', strokeLinecap: 'round' }
  if (tipo === 'llora') return (
    <g>
      <path d="M-9-83L-4-80-9-78M9-83L4-80 9-78" {...linea} />
      <ellipse cy="-72.500" rx="4.800" ry="4.200" fill="#5a1038" /><ellipse cy="-70.500" rx="2.800" ry="1.700" fill="#ff8fb0" />
      {[0, 1, 2, 3, 4, 5].map(i => <circle key={i} className={`lagrima lagrima--${i % 2 ? 'b' : 'a'}`} cx={i % 2 ? 7 : -7} cy="-79" r="2.600" fill="#8fd0ff" style={{ animationDelay: `${-i * 0.15}s` }} />)}
    </g>
  )
  if (tipo === 'beso') return (
    <g transform="translate(5 0)">
      <path d="M-8-80Q-5-84-2-80M3-80Q6-84 9-80" {...linea} />
      <ellipse cx="6.500" cy="-73" rx="2" ry="2.300" fill="#d8437f" />
    </g>
  )
  return (
    <g>
      {tipo === 'calma' ? <path d="M-8-80Q-5-77-2-80M2-80Q5-77 8-80" {...linea} /> : <g fill={PELO}><circle cx="-5" cy="-80" r="2" /><circle cx="5" cy="-80" r="2" /></g>}
      {tipo === 'grita' ? <path d="M-5-75H5Q4-67 0-67-4-67-5-75z" fill="#5a1038" />
        : tipo === 'susto' ? <ellipse cy="-72.500" rx="2.400" ry="3" fill="#5a1038" />
          : tipo === 'triste' ? <><path d="M-4-71Q0-75 4-71" {...linea} /><circle cx="-7" cy="-74.500" r="2" fill="#8fd0ff" /><circle cx="7" cy="-73" r="2" fill="#8fd0ff" /></>
            : <path d="M-4.500-74Q0-69 4.500-74" {...linea} />}
    </g>
  )
}

const Muneco = ({ ella, cara, brazos }) => {
  const tono = ella ? '#9b5cff' : '#4f7bff'
  const lado = ella ? -1 : 1
  const [atras, adelante] = BRAZOS[brazos]
  return (
    <g>
      <rect x={ella ? 8 : -20} y="-60" width="12" height="30" rx="5" fill="#9785d6" />
      <g className="pie pie--a"><path d="M-14-24H-1V0H-14z" fill="url(#traje)" /><path d="M-15-5H-1V0H-15z" fill={tono} /></g>
      <g className="pie pie--b"><path d="M1-24H14V0H1z" fill="url(#traje)" /><path d="M1-5H15V0H1z" fill={tono} /></g>
      <rect x="-17" y="-64" width="34" height="44" rx="13" fill="url(#traje)" /><path d="M-17-27H17" stroke={tono} strokeWidth="4" />
      <path d="M0-37c-8-5-4-10 0-6 4-4 8 1 0 6" fill={tono} />
      {ella && <path d="M-15-84C-19-71-18-66-12-64L12-64C18-66 19-71 15-84z" fill={PELO} />}
      <circle cy="-81" r="14.500" fill={PIEL} />
      {ella
        ? <><path d="M-15-80C-17-101 17-101 15-80 11-88 4-91-3-92-6-87-11-84-15-80z" fill={PELO} /><g transform="translate(11 -93)" fill="#a9c0ff"><circle cy="-3" r="2.300" /><circle cx="3" cy="-1" r="2.300" /><circle cx="2" cy="2.500" r="2.300" /><circle cx="-2" cy="2.500" r="2.300" /><circle cx="-3" cy="-1" r="2.300" /><circle r="1.700" fill="#fff" /></g></>
        : <path d="M-15-81C-19-101 16-103 15-82 12-88 8-90 5-91-1-87-10-88-15-81z" fill={PELO} />}
      <g transform={espejo(lado)}><Cara tipo={cara} /></g>
      <circle cx="-9" cy="-75" r="2.600" fill="#f59ac0" opacity=".65" /><circle cx="9" cy="-75" r="2.600" fill="#f59ac0" opacity=".65" />
      <circle cy="-82" r="21.500" fill="#cfe0ff" opacity=".14" /><circle cy="-82" r="21.500" fill="none" stroke="#f6f2ff" strokeWidth="2.200" />
      <path d="M-14-92Q-10-98-3-99" stroke="#fff" strokeWidth="2.500" fill="none" strokeLinecap="round" opacity=".9" />
      <g transform={espejo(lado)}><Brazo d={atras} /><Brazo d={adelante} /></g>
    </g>
  )
}

// La puerta y la rampa van pegadas al cohete
export const Puerta = () => (
  <g>
    <path className="rampa" d="M-11 57H11L-4 90H-38z" fill="#b9a6ee" stroke="#6f56c8" strokeWidth="2" strokeLinejoin="round" />
    <rect x="-13" y="12" width="26" height="47" rx="9" fill="#5b34c9" /><rect x="-10" y="15" width="20" height="42" rx="7" fill="#ffe7b0" />
    <g className="puerta"><rect x="-10" y="15" width="20" height="42" rx="7" fill="#d9ccfa" /><circle cx="5" cy="37" r="2" fill="#5b34c9" /></g>
  </g>
)

const EL = { corre: ['grita', 'arriba'], cae: ['susto', 'arriba'], llora: ['llora', 'suelo'], ayuda: ['llora', 'suelo'], levanta: ['triste', 'mano'], abraza: ['calma', 'abraza'], beso: ['beso', 'abraza'], fin: ['feliz', 'abraza'] }
const ELLA = { cae: ['susto', 'abajo'], llora: ['susto', 'abajo'], ayuda: ['susto', 'mano'], levanta: ['feliz', 'mano'], abraza: ['calma', 'abraza'], beso: ['beso', 'abraza'], fin: ['feliz', 'abraza'] }

const Escena = ({ paso }) => {
  const [caraEl, brazosEl] = EL[paso] || ['feliz', 'abajo']
  const [caraElla, brazosElla] = ELLA[paso] || ['feliz', 'abajo']
  return (
    <g className="escena">
      <path d="M340 356Q342 343 352 343 363 344 365 356z" fill="#6a56b8" />
      <g className="actor actor--el"><ellipse className="sombra" rx="24" ry="5" fill="#3d2c86" opacity=".4" /><g className="gira"><g className="brinca"><Muneco cara={caraEl} brazos={brazosEl} /></g></g></g>
      <g className="actor actor--ella"><ellipse className="sombra" rx="24" ry="5" fill="#3d2c86" opacity=".4" /><g className="gira"><g className="brinca"><Muneco ella cara={caraElla} brazos={brazosElla} /></g></g></g>
      {paso === 'cae' && <g className="polvo" fill="#efe8ff">{[-46, -28, -10, 8, 24].map((x, i) => <circle key={x} cx={330 + x} cy="366" r={7 + i % 3 * 3} style={{ '--x': `${x * 0.8}px`, '--y': `${-14 - i % 2 * 12}px` }} />)}</g>}
      {(paso === 'beso' || paso === 'fin') && <g transform="translate(384 245)"><path className="latido-c" d="M0 8C-20-6-11-19 0-10 11-19 20-6 0 8z" fill="#c06bff" /></g>}
    </g>
  )
}

export default Escena
