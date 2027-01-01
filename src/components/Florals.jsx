// Original pen-and-ink ornament. Every stem, vein and petal follows the current palette.
function Leaf({ x, y, a, s = 1, flip = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s * flip} ${s})`}>
      <path d="M0 0C-19-31 2-59 22-77C14-59 28-25 0 0Z" fill="currentColor" fillOpacity=".11" />
      <path d="M-1 5C1-24 6-51 22-77" />
      <g strokeWidth="var(--bouquet-detail, .54)">
        {Array.from({ length: 12 }, (_, i) => {
          const t = i / 12,
            y = -6 - t * 63,
            x = t * 6 + t * t * 10
          return (
            <path
              key={i}
              d={`M${x} ${y} q${-6 + 6 * t} -6 ${-6 * (1 - t)} -13 M${x} ${y} l${(6 + 6 * Math.sin(t * Math.PI)) * (1 - t)} ${-8 + 6 * t}`}
            />
          )
        })}
      </g>
    </g>
  )
}

function Blossom({ x, y, a = 0, s = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s} ${s * 0.86})`}>
      {[0, 143, 286, 72, 215].map((r, j) => (
        <g transform={`rotate(${r}) scale(1 ${[1.09, 0.96, 1.16, 1, 0.93][j]})`} key={r}>
          <path
            fill="var(--paper)"
            d="M0 0C-18-4-43-14-44-38Q-45-49-36-48C-36-62-22-55-18-64Q-12-69-6-63Q2-71 8-64Q17-66 20-58C35-58 39-49 36-41C43-25 23-9 0 0Z"
          />
          <path d="M-39-44Q-35-47-34-40M-32-51Q-24-52-21-56M-14-61Q-11-59-9-51M5-61L4-56M21-54Q26-51 22-43M32-46Q32-35 26-32" />
          <g strokeWidth="var(--bouquet-detail, .54)">
            {Array.from({ length: 18 }, (_, i) => {
              let d = (i - 9) * 3.7
              return (
                <path
                  key={i}
                  d={`M0 0 Q${d * 0.62} -10 ${d * (i % 2 ? 0.67 : 1)} ${-17 - ((i * 17) % 23) - 8 * Math.cos(d / 15)}`}
                />
              )
            })}
          </g>
        </g>
      ))}
      {Array.from({ length: 35 }, (_, i) => (
        <g key={i} transform={'rotate(' + i * 137.5 + ')'}>
          <path d={'M0 0q-3 -7 1 ' + (-10 - (i % 9))} />
          <ellipse fill="currentColor" cx="1" cy={-10 - (i % 9)} rx=".8" ry="1.8" />
        </g>
      ))}
      <circle fill="var(--paper)" r="7" />
      <circle r="4.5" strokeWidth="4" strokeDasharray=".8 1.5" />
    </g>
  )
}
function Sprig({ x, y, a, s }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
      <path d="M0 0Q36-71 20-150M16-42Q33-65 61-72M21-70Q20-95-2-115M23-109Q35-127 48-134" />
      {[
        [61, -72, 50],
        [20, -150, -10],
        [-2, -115, -40],
        [48, -134, 45],
      ].map(([u, v, k]) => (
        <g key={u} transform={`translate(${u} ${v}) rotate(${k})`}>
          <path fill="var(--paper)" d="M0 0C-18-28-4-36 0-32C13-37 17-14 0 0Z" />
          <path d="M0 0q-6-13-3-24M0 0q7-19 5-26M0 0l-13-18M0 0l14-18" />
        </g>
      ))}
    </g>
  )
}
export function Bouquet({ className = '' }) {
  return (
    <svg
      className={'bouquet ' + className}
      viewBox="0 0 250 220"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.35"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M16 202Q80 149 91 75 M14 203Q55 151 50 56 M16 202Q87 157 189 169 M33 188Q85 124 150 121 M59 170Q119 136 163 66" />
      <Sprig x={51} y={125} a={-18} s={0.58} />
      <Sprig x={130} y={163} a={75} s={0.55} />
      <Leaf x={31} y={183} a={-28} s={0.86} />
      <Leaf x={49} y={164} a={-9} s={1.2} />
      <Leaf x={85} y={137} a={20} s={1.1} />
      <Leaf x={82} y={169} a={95} s={1.1} />
      <Leaf x={119} y={165} a={84} s={1} />
      <Leaf x={142} y={93} a={21} s={0.91} />
      <Leaf x={143} y={105} a={55} s={0.73} />
      <Blossom x={94} y={76} a={10} s={0.68} />
      <Blossom x={167} y={129} a={-8} s={0.47} />
      <Blossom x={78} y={146} a={39} s={0.56} />
    </svg>
  )
}
