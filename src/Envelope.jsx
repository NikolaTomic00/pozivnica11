import Initials from './components/Initials'

// Foil tooling along the fold. The same path is used on the silk liner.
export function Fillet() {
  return (
    <svg className="fillet" viewBox="0 0 1000 390" preserveAspectRatio="none">
      <defs>
        <linearGradient id="edgeGold">
          <stop stopColor="#aa874c" />
          <stop offset=".24" stopColor="#fff1b6" />
          <stop offset=".48" stopColor="#b28b49" />
          <stop offset=".75" stopColor="#fff2bd" />
          <stop offset="1" stopColor="#a68145" />
        </linearGradient>
      </defs>
      <path
        d="M0 -15 465 330 Q500 357 535 330L1000 -15"
        stroke="url(#edgeGold)"
        strokeWidth="3"
        fill="none"
      />
      <path
        d="M0 -24 465 321 Q500 348 535 321L1000 -24"
        stroke="url(#edgeGold)"
        strokeWidth="1.3"
        fill="none"
      />
    </svg>
  )
}

function Olive({ side }) {
  return (
    <svg className={'olive ' + side} viewBox="0 0 220 220" fill="currentColor">
      <path
        d="M-3 213 Q30 120 159 68 Q181 58 195 31"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      {[
        [12, 182, -15],
        [16, 175, 99],
        [35, 150, 6],
        [39, 145, 85],
        [65, 122, 17],
        [72, 117, 84],
        [98, 100, 22],
        [110, 92, 85],
        [139, 77, 29],
        [147, 73, 78],
        [174, 58, 34],
      ].map(([x, y, a], i) => (
        <g key={i} transform={`translate(${x} ${y}) rotate(${a}) scale(${1 - i * 0.036})`}>
          <path d="M0 0Q-15-18 0-69C-2-40 20-27 0 0 M0-3Q7-18-1-49Q4-15 0-3" fillRule="evenodd" />
          {i % 3 === 1 && (
            <>
              <path d="M0 1 Q9 -15 24 -20" stroke="currentColor" strokeWidth="1.3" fill="none" />
              <ellipse cx="22" cy="-19" rx="5" ry="8" transform="rotate(56 22 -19)" />
            </>
          )}
        </g>
      ))}
    </svg>
  )
}

export function Wax() {
  return (
    <div className="wax">
      <div className="stamp">
        <svg viewBox="0 0 220 220" aria-hidden="true">
          <Initials />
        </svg>
      </div>
    </div>
  )
}

export function Couple({ design: { names } }) {
  return (
    <div>
      {names[0]} <em className="conjunction">i</em> {names[1]}
    </div>
  )
}
export function BottomFold() {
  return (
    <div className="bottom-shadow">
      <div className="fold bottom stock">
        <Olive side="west" />
        <Olive side="east" />
      </div>
    </div>
  )
}
