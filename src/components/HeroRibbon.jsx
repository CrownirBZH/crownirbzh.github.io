// Habillage du premier écran : un ruban de lumière qui entre par le bord
// droit, sous l'en-tête, descend en courbe et sort par le bas. Purement
// décoratif, masqué aux technologies d'assistance.
const CURVE = 'M1680 20C1340 100 1470 390 1130 520C850 640 1000 880 690 1040'

// Filets clairs posés sur le ruban : décalage horizontal et opacité.
const STRANDS = [
  [-96, 0.16],
  [-58, 0.3],
  [-22, 0.5],
  [18, 0.34],
  [52, 0.22],
  [92, 0.12],
]

export default function HeroRibbon() {
  return (
    <svg
      className="hero__ribbon"
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMaxYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="ribbon-a" gradientUnits="userSpaceOnUse" x1="1500" y1="-60" x2="700" y2="960">
          <stop offset="0" stopColor="#cfc6ff" />
          <stop offset="0.35" stopColor="#8f7dff" />
          <stop offset="0.75" stopColor="#4a39cf" />
          <stop offset="1" stopColor="#4a39cf" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="ribbon-b" gradientUnits="userSpaceOnUse" x1="1500" y1="-60" x2="700" y2="960">
          <stop offset="0" stopColor="#f0b8ff" />
          <stop offset="0.5" stopColor="#b06bff" />
          <stop offset="1" stopColor="#6a3fd6" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="ribbon-c" gradientUnits="userSpaceOnUse" x1="1500" y1="-60" x2="700" y2="960">
          <stop offset="0" stopColor="#7fd0ff" />
          <stop offset="0.6" stopColor="#5a7dff" />
          <stop offset="1" stopColor="#3a3fb0" stopOpacity="0" />
        </linearGradient>
        <filter id="ribbon-blur" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="60" />
        </filter>
      </defs>
      <g fill="none" strokeLinecap="round">
        <path d={CURVE} stroke="#6a5cff" strokeWidth="300" opacity="0.32" filter="url(#ribbon-blur)" />
        <path
          d={CURVE}
          stroke="url(#ribbon-c)"
          strokeWidth="56"
          opacity="0.85"
          transform="translate(-128 -26)"
        />
        <path d={CURVE} stroke="url(#ribbon-a)" strokeWidth="170" opacity="0.92" />
        <path d={CURVE} stroke="url(#ribbon-b)" strokeWidth="64" opacity="0.9" transform="translate(96 34)" />
        {STRANDS.map(([dx, opacity]) => (
          <path
            key={dx}
            d={CURVE}
            stroke="#ffffff"
            strokeWidth="1.4"
            opacity={opacity}
            transform={`translate(${dx} 0)`}
          />
        ))}
      </g>
    </svg>
  )
}
