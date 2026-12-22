const PIEL = '#f0c7ac'
const PELO = '#2a1748'

// Uno de los gemelos, en su traje espacial chiquito
const Bebe = ({ tono, claro, mono }) => (
  <g className="bebe">
    <path d="M-10 0C-14 12-8 23 3 23 16 23 19 12 13 3z" fill={tono} />
    <path d="M-7 9Q4 15 15 8" stroke={claro} strokeWidth="2.5" fill="none" strokeLinecap="round" />
    <circle cy="-3" r="10" fill={PIEL} />
    <path d="M-4-12Q-1-19 4-15 0-15 1-11z" fill={PELO} />
    <circle cx="-3.600" cy="-3" r="1.500" fill={PELO} /><circle cx="3.600" cy="-3" r="1.500" fill={PELO} />
    <path d="M-2.500 1.500Q0 4 2.500 1.500" stroke={PELO} strokeWidth="1.300" fill="none" strokeLinecap="round" />
    <circle cx="-6.500" cy="0" r="1.900" fill="#f59ac0" opacity=".6" /><circle cx="6.500" cy="0" r="1.900" fill="#f59ac0" opacity=".6" />
    {mono && <path d="M5-12C1-17 0-10 5-12 10-17 11-9 5-12" fill="#a06bff" />}
    <circle cy="-3" r="13" fill="#cfe0ff" opacity=".22" stroke="#f6f2ff" strokeWidth="1.600" strokeOpacity="1" />
  </g>
)

const Persona = ({ ella }) => {
  const tono = ella ? '#9b5cff' : '#4f7bff'
  return (
    <g>
      <rect x={ella ? 8 : -20} y="-62" width="12" height="32" rx="5" fill="#9785d6" />
      <path d="M-14-24V0H-2V-14H2V0H14V-24z" fill="url(#traje)" /><path d="M-14-4H-2V0H-14zM2-4H14V0H2z" fill={tono} />
      <rect x="-17" y="-64" width="34" height="44" rx="13" fill="url(#traje)" /><path d="M-17-27H17" stroke={tono} strokeWidth="4" />
      {ella && <path d="M-15-84C-19-71-18-66-12-64L12-64C18-66 19-71 15-84z" fill={PELO} />}
      <circle cy="-81" r="14.500" fill={PIEL} />
      {ella
        ? <><path d="M-15-80C-17-101 17-101 15-80 11-88 4-91-3-92-6-87-11-84-15-80z" fill={PELO} /><g transform="translate(11 -93)" fill="#a9c0ff"><circle cy="-3" r="2.300" /><circle cx="3" cy="-1" r="2.300" /><circle cx="2" cy="2.500" r="2.300" /><circle cx="-2" cy="2.500" r="2.300" /><circle cx="-3" cy="-1" r="2.300" /><circle r="1.700" fill="#fff" /></g></>
        : <path d="M-15-81C-19-101 16-103 15-82 12-88 8-90 5-91-1-87-10-88-15-81z" fill={PELO} />}
      <g fill={PELO}><circle cx="-5" cy="-80" r="1.900" /><circle cx="5" cy="-80" r="1.900" /></g>
      <path d="M-4.500-74Q0-69 4.500-74" stroke={PELO} strokeWidth="1.700" fill="none" strokeLinecap="round" />
      <circle cx="-9" cy="-76" r="2.600" fill="#f59ac0" opacity=".6" /><circle cx="9" cy="-76" r="2.600" fill="#f59ac0" opacity=".6" />
      <circle cy="-82" r="21.500" fill="#cfe0ff" opacity=".2" /><circle cy="-82" r="21.500" fill="none" stroke="#f6f2ff" strokeWidth="2.400" />
      <path d="M-14-92Q-10-98-3-99" stroke="#fff" strokeWidth="2.500" fill="none" strokeLinecap="round" opacity=".9" />
    </g>
  )
}

// La familia completa: cada uno con un gemelo en brazos
const Familia = () => (
  <g className="familia">
    <ellipse cy="1" rx="66" ry="8" fill="#3d2c86" opacity=".45" />
    <path d="M-14-46Q0-32 14-46" stroke="#e2d8fb" strokeWidth="9" strokeLinecap="round" fill="none" />
    <g transform="translate(-28 0)"><Persona /></g><g transform="translate(28 0)"><Persona ella /></g>
    <g transform="translate(-37 -49)"><Bebe tono="#6b93ff" claro="#dbe5ff" /></g>
    <g transform="translate(37 -49) scale(-1 1)"><Bebe tono="#b48bff" claro="#f0e6ff" mono /></g>
    <path d="M-45-46C-54-30-42-23-24-29M45-46C54-30 42-23 24-29" stroke="#f1ebff" strokeWidth="8.500" strokeLinecap="round" fill="none" />
    <path className="latido-c" d="M0-108C-20-122-11-135 0-126 11-135 20-122 0-108z" fill="#a06bff" />
  </g>
)

export default Familia
