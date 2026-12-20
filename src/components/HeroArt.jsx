// Premier écran, ordinateur : le plan d'une API dessiné comme un plan de
// métro. Les lignes pâles sont les routes, les stations les mêmes anneaux
// que le déroulé de mission. Le tracé violet, le chemin d'attaque, part
// d'une entrée, emprunte les routes et s'arrête sur la faille trouvée.
// Purement décoratif, masqué aux technologies d'assistance (aucun texte).

// Routes de l'API : tracés à 45°, sur une trame de 40.
const LINES = [
  'M40 120H200L280 200V480L360 560H440',
  'M40 520H120L200 440H440',
  'M440 120V160L360 240H120L40 320',
]

// Stations ordinaires.
const STOPS = [
  [40, 120],
  [120, 120],
  [200, 120],
  [440, 560],
  [360, 440],
  [440, 440],
  [200, 240],
  [120, 240],
  [40, 320],
]

// Chemin d'attaque : il emprunte trois routes, de l'entrée à la faille.
const PATH = 'M40 520H120L200 440H280V240H360L440 160V120'
// Correspondances traversées par le chemin.
const HUBS = [
  [280, 440],
  [280, 240],
]
const ENTRY = [40, 520]
const TARGET = [440, 120]

// Les identifiants (motif, dégradés, masque) sont globaux dans la page :
// ils restent uniques car l'illustration n'apparaît qu'une fois, dans le
// premier écran de l'accueil.
export default function HeroArt() {
  return (
    <div className="hero__art">
      <svg viewBox="-16 -16 512 632" aria-hidden="true" focusable="false">
        <defs>
          {/* Halo doux derrière le plan : couleur portée par le CSS. */}
          <radialGradient id="hero-art-glow">
            <stop className="hero__art-glow-stop" offset="0" />
            <stop className="hero__art-glow-stop hero__art-glow-stop--end" offset="1" />
          </radialGradient>
          <pattern id="hero-art-dot" width="40" height="40" patternUnits="userSpaceOnUse">
            <circle cx="20" cy="20" r="2.25" />
          </pattern>
          <radialGradient id="hero-art-fade">
            <stop offset="0.4" stopColor="#fff" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </radialGradient>
          <mask id="hero-art-mask">
            <rect x="-40" y="-40" width="560" height="680" fill="url(#hero-art-fade)" />
          </mask>
        </defs>
        <circle cx="240" cy="300" r="260" fill="url(#hero-art-glow)" />
        <rect
          className="hero__art-grid"
          x="-40"
          y="-40"
          width="560"
          height="680"
          fill="url(#hero-art-dot)"
          mask="url(#hero-art-mask)"
        />
        <g className="hero__art-lines">
          {LINES.map((d) => (
            <path key={d} d={d} />
          ))}
        </g>
        {STOPS.map(([x, y]) => (
          <circle key={`${x}-${y}`} className="hero__art-stop" cx={x} cy={y} r="10" />
        ))}
        <path className="hero__art-path" d={PATH} pathLength="1" />
        {HUBS.map(([x, y]) => (
          <circle key={`${x}-${y}`} className="hero__art-hub" cx={x} cy={y} r="13" />
        ))}
        <circle className="hero__art-hub" cx={ENTRY[0]} cy={ENTRY[1]} r="10" />
        <circle className="hero__art-pulse" cx={TARGET[0]} cy={TARGET[1]} r="28" />
        <circle className="hero__art-halo" cx={TARGET[0]} cy={TARGET[1]} r="44" />
        <circle className="hero__art-halo" cx={TARGET[0]} cy={TARGET[1]} r="28" />
        <circle className="hero__art-target" cx={TARGET[0]} cy={TARGET[1]} r="16" />
      </svg>
    </div>
  )
}
