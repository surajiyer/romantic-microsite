// A hand-built rose bouquet illustration. Purely decorative SVG (no external assets).
export default function RoseBouquet() {
  return (
    <svg viewBox="0 0 300 340" role="img" aria-label="A bouquet of red roses">
      <defs>
        <radialGradient id="rose" cx="50%" cy="40%" r="65%">
          <stop offset="0%" stopColor="#ff6b8b" />
          <stop offset="55%" stopColor="#e63558" />
          <stop offset="100%" stopColor="#b21e40" />
        </radialGradient>
        <linearGradient id="leaf" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#5bbf6a" />
          <stop offset="100%" stopColor="#2f8f43" />
        </linearGradient>
        <linearGradient id="wrap" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffd9e2" />
          <stop offset="100%" stopColor="#ffb3c6" />
        </linearGradient>
      </defs>

      {/* Stems */}
      <g stroke="#2f8f43" strokeWidth="5" strokeLinecap="round" fill="none">
        <path d="M150 150 L150 285" />
        <path d="M105 160 L140 285" />
        <path d="M195 160 L160 285" />
        <path d="M125 145 L148 285" />
        <path d="M175 145 L152 285" />
      </g>

      {/* Leaves */}
      <g fill="url(#leaf)">
        <path d="M150 210 C120 200 108 220 120 240 C150 238 158 226 150 210 Z" />
        <path d="M150 235 C180 225 192 245 180 265 C150 263 142 251 150 235 Z" />
      </g>

      {/* Roses */}
      <g>
        <Rose x={150} y={120} r={44} />
        <Rose x={102} y={148} r={36} />
        <Rose x={198} y={148} r={36} />
        <Rose x={122} y={110} r={32} />
        <Rose x={178} y={110} r={32} />
      </g>

      {/* Wrapping paper */}
      <path
        d="M110 275 L190 275 L215 330 L85 330 Z"
        fill="url(#wrap)"
        stroke="#ff8fab"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path d="M150 275 L150 330" stroke="#ff8fab" strokeWidth="2" opacity="0.6" />

      {/* Ribbon */}
      <g fill="#d6336c">
        <path d="M150 300 l-22 -14 l0 28 z" />
        <path d="M150 300 l22 -14 l0 28 z" />
        <circle cx="150" cy="300" r="7" />
      </g>
    </svg>
  )
}

type RoseProps = {
  x: number
  y: number
  r: number
}

function Rose({ x, y, r }: RoseProps) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r} fill="url(#rose)" />
      <g fill="none" stroke="#8f1631" strokeWidth={r * 0.06} opacity="0.55" strokeLinecap="round">
        <path d={`M0 0 m${-r * 0.45} 0 a${r * 0.45} ${r * 0.45} 0 1 1 ${r * 0.9} 0`} />
        <path d={`M0 0 m${-r * 0.28} 0 a${r * 0.28} ${r * 0.28} 0 1 0 ${r * 0.56} 0`} />
        <path d={`M ${-r * 0.15} ${-r * 0.15} q ${r * 0.15} ${-r * 0.2} ${r * 0.3} 0`} />
      </g>
      <path
        d={`M0 ${-r * 0.1} q ${-r * 0.22} ${r * 0.18} 0 ${r * 0.32} q ${r * 0.22} ${-r * 0.14} 0 ${-r * 0.32} Z`}
        fill="#ff8fab"
        opacity="0.75"
      />
    </g>
  )
}
