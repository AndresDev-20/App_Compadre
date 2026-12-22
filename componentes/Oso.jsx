const TONOS = {
  morado: { a: '#d9c2ff', b: '#9a6cf5', c: '#6a3fd0', claro: '#f3eaff', lazo: '#5f8dff' },
  azul: { a: '#bcd1ff', b: '#5f8af5', c: '#3355c8', claro: '#eaf1ff', lazo: '#a06bff' },
}

// Osito de peluche sentado. "abraza" estira los brazos hacia adelante; "regalo" es lo que carga
const Oso = ({ tono = 'morado', mono, abraza, regalo = true }) => {
  const t = TONOS[tono]
  const f = `url(#oso-${tono})`
  return (
    <g className="oso">
      <defs><radialGradient id={`oso-${tono}`} cx=".36" cy=".26" r=".85"><stop offset="0" stopColor={t.a} /><stop offset=".6" stopColor={t.b} /><stop offset="1" stopColor={t.c} /></radialGradient></defs>
      <ellipse cy="72" rx="58" ry="8" fill="#0d0635" opacity=".35" />
      <ellipse cy="30" rx="42" ry="42" fill={f} />
      <ellipse cy="36" rx="25" ry="27" fill={t.claro} opacity=".85" />
      <g><ellipse cx="-35" cy="58" rx="21" ry="17" fill={f} /><ellipse cx="-39" cy="59" rx="12" ry="11" fill={t.claro} /><path d="M-39 66c-9-6-4-12 0-7 4-5 9 1 0 7" fill={t.b} /></g>
      <g><ellipse cx="35" cy="58" rx="21" ry="17" fill={f} /><ellipse cx="39" cy="59" rx="12" ry="11" fill={t.claro} /><path d="M39 66c-9-6-4-12 0-7 4-5 9 1 0 7" fill={t.b} /></g>
      <g className="oso__cabeza">
        <circle cx="-34" cy="-66" r="17" fill={f} /><circle cx="-34" cy="-66" r="9.500" fill={t.claro} />
        <circle cx="34" cy="-66" r="17" fill={f} /><circle cx="34" cy="-66" r="9.500" fill={t.claro} />
        <ellipse cy="-36" rx="47" ry="42" fill={f} />
        <ellipse cy="-22" rx="22" ry="17" fill={t.claro} />
        <path d="M-7-32Q0-36 7-32 6-24 0-23-6-24-7-32z" fill="#23124f" /><path d="M0-23V-17M-8-17Q-4-12 0-17 4-12 8-17" stroke="#23124f" strokeWidth="2.400" strokeLinecap="round" fill="none" />
        <g className="oso__ojos" fill="#23124f"><circle cx="-20" cy="-40" r="5.500" /><circle cx="20" cy="-40" r="5.500" /><circle cx="-18" cy="-42" r="1.900" fill="#fff" /><circle cx="22" cy="-42" r="1.900" fill="#fff" /></g>
        <ellipse cx="-32" cy="-26" rx="8" ry="5" fill="#ffc4f0" opacity=".7" /><ellipse cx="32" cy="-26" rx="8" ry="5" fill="#ffc4f0" opacity=".7" />
        {mono && <g transform="translate(26 -76) rotate(18)" fill={t.lazo}><path d="M0 0C-8-14-24-12-22 0-24 12-8 14 0 0C8-14 24-12 22 0 24 12 8 14 0 0z" /><circle r="5" fill="#e6edff" /></g>}
      </g>
      {!mono && <g transform="translate(0 3)" fill={t.lazo}><path d="M0 0C-7-10-20-9-18 0-20 9-7 10 0 0C7-10 20-9 18 0 20 9 7 10 0 0z" /><circle r="4.500" fill="#efe6ff" /></g>}
      {regalo && <path className="oso__regalo" d="M0 58C-34 34-24 8 0 24 24 8 34 34 0 58z" fill="#7a35f0" stroke="#d9c6ff" strokeWidth="2.500" />}
      {abraza
        ? <g className="oso__brazo"><path d="M8 14Q44 4 66 14" stroke={t.b} strokeWidth="24" strokeLinecap="round" fill="none" /><circle cx="66" cy="14" r="8" fill={t.claro} opacity=".6" /></g>
        : <><ellipse cx="-34" cy="26" rx="12" ry="24" transform="rotate(-38 -34 26)" fill={f} /><ellipse cx="34" cy="26" rx="12" ry="24" transform="rotate(38 34 26)" fill={f} /></>}
    </g>
  )
}

export default Oso
