import Initials from './Initials'

function Laurel() {
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      <path d="M115 190C57 181 16 143 24 79M44 151Q27 136 14 133M33 132Q32 114 40 102" />
      {[[24,83,-12],[24,100,-42],[27,112,26],[31,124,-56],[40,142,0],
        [48,154,-68],[59,163,8],[71,171,-80],[88,180,32]].map(([x,y,angle]) => (
        <g key={y} transform={'translate('+x+' '+y+') rotate('+angle+')'}>
          <path d="M0 0Q-9-10 0-24Q8-9 0 0Z" fill="currentColor" fillOpacity=".13"/>
          <path d="M0 0Q-2-8 0-18" strokeWidth=".8"/>
        </g>
      ))}
      <circle cx="12" cy="132" r="2.5" fill="currentColor" />
      <circle cx="41" cy="100" r="2" />
      <circle cx="19" cy="70" r="1.6" fill="currentColor" />
    </g>
  )
}

export default function WeddingLogo() {
  return (
    <svg className="wedding-logo" viewBox="0 0 220 208" fill="none" stroke="currentColor"
      strokeWidth="1.35" role="img" aria-label="Monogram Milice i Dušana">
      <path d="M99 28C23 38 21 154 99 177M121 28C197 38 199 154 121 177" />
      <path d="M92 25C30 41 24 109 57 151M128 25C190 41 196 109 163 151" strokeWidth=".75"/>
      <path d="M110 7Q112 24 122 27Q112 30 110 44Q108 30 98 27Q108 24 110 7Z"
        fill="currentColor" stroke="none"/>
      <path d="M97 19L94 14M123 19L126 14M110 181l4 6-4 6-4-6Z"/>
      <Laurel />
      <g transform="translate(220 0) scale(-1 1)"><Laurel /></g>
      <g transform="translate(5 -2) scale(.95)" className="logo-type"><Initials /></g>
    </svg>
  )
}
