// Illustrations des sections, dans le même dessin que celle du premier
// écran : des panneaux d'interface réduits à des barres, sans texte.
// Purement décoratives, masquées aux technologies d'assistance ; les
// couleurs viennent du CSS (classes .art-*).

// Requêtes d'API, dont une réponse fautive.
const Api = () => (
  <svg viewBox="0 0 320 160" aria-hidden="true">
    <rect className="art-surface" x="40" y="18" width="240" height="124" rx="12" />
    <rect className="art-flaw" x="48" y="62" width="224" height="36" rx="8" />
    {[
      [34, 110, false],
      [71, 86, true],
      [108, 64, false],
    ].map(([y, width, flaw]) => (
      <g key={y}>
        <rect className={flaw ? 'art-alert' : 'art-accent-soft'} x="58" y={y} width="40" height="18" rx="9" />
        <rect className="art-mid" x="110" y={y + 5} width={width} height="8" rx="4" />
        <circle className={flaw ? 'art-alert' : 'art-ok'} cx="256" cy={y + 9} r="4.5" />
      </g>
    ))}
  </svg>
)

// Application mobile, son stockage et ses échanges observés de l'extérieur.
const Mobile = () => (
  <svg viewBox="0 0 320 160" aria-hidden="true">
    <path className="art-link" d="M96 62h30M194 100h30" />
    <rect className="art-surface" x="36" y="46" width="60" height="32" rx="9" />
    <rect className="art-mid" x="48" y="58" width="36" height="8" rx="4" />
    <rect className="art-surface" x="224" y="84" width="60" height="32" rx="9" />
    <circle className="art-alert" cx="240" cy="100" r="4.5" />
    <rect className="art-mid" x="252" y="96" width="22" height="8" rx="4" />
    <rect className="art-surface" x="116" y="8" width="88" height="144" rx="18" />
    <rect className="art-screen" x="122" y="14" width="76" height="132" rx="13" />
    <rect className="art-dim" x="146" y="20" width="28" height="6" rx="3" />
    <rect className="art-strong" x="132" y="38" width="40" height="8" rx="4" />
    <rect className="art-accent-soft" x="132" y="56" width="56" height="30" rx="7" />
    <rect className="art-mid" x="132" y="96" width="56" height="7" rx="3.5" />
    <rect className="art-dim" x="132" y="110" width="36" height="7" rx="3.5" />
    <rect className="art-accent" x="132" y="126" width="56" height="12" rx="6" />
  </svg>
)

// Page web, avec un champ de saisie détourné.
const Web = () => (
  <svg viewBox="0 0 320 160" aria-hidden="true">
    <rect className="art-surface" x="40" y="16" width="240" height="128" rx="12" />
    <rect className="art-dim" x="56" y="27" width="150" height="10" rx="5" />
    <path className="art-rule" d="M40 48h240" />
    <rect className="art-panel-2" x="56" y="62" width="62" height="68" rx="8" />
    <rect className="art-strong" x="132" y="62" width="70" height="9" rx="4.5" />
    <rect className="art-dim" x="132" y="80" width="120" height="7" rx="3.5" />
    <rect className="art-flaw" x="132" y="100" width="132" height="28" rx="7" />
    <rect className="art-alert" x="142" y="110" width="58" height="8" rx="4" />
  </svg>
)

// Lignes de code décompilé : [retrait, [classe, largeur]...].
const CODE = [
  [0, ['art-accent', 46], ['art-mid', 90]],
  [1, ['art-mid', 70], ['art-dim', 120]],
  [1, ['art-accent', 34], ['art-mid', 60], ['art-dim', 44]],
  [2, ['art-mid', 110], ['art-dim', 60]],
  [2, ['art-alert', 52], ['art-strong', 120]],
  [2, ['art-mid', 80]],
  [1, ['art-dim', 30]],
  [1, ['art-accent', 40], ['art-mid', 130]],
  [2, ['art-mid', 64], ['art-dim', 96]],
  [0, ['art-dim', 26]],
]

// Code décompilé, et le secret qu'on y retrouve.
const Code = () => (
  <svg viewBox="0 0 520 380" aria-hidden="true">
    <rect className="art-surface" x="0.5" y="0.5" width="459" height="339" rx="18" />
    <rect className="art-strong" x="24" y="22" width="90" height="10" rx="5" />
    <rect className="art-panel-2" x="126" y="19" width="64" height="16" rx="8" />
    <path className="art-rule" d="M0 52h460" />
    <rect className="art-accent-soft" x="12" y="170" width="436" height="28" rx="7" />
    {CODE.map(([indent, ...parts], i) => {
      let x = 62 + indent * 24
      const y = 76 + i * 26
      return (
        // biome-ignore lint/suspicious/noArrayIndexKey: liste fixe, jamais réordonnée
        <g key={i}>
          <rect className="art-dim" x="24" y={y} width="16" height="8" rx="4" />
          {parts.map(([cls, width]) => {
            const rect = <rect key={x} className={cls} x={x} y={y} width={width} height="8" rx="4" />
            x += width + 10
            return rect
          })}
        </g>
      )
    })}
    <path className="art-link" d="M340 184c60 0 44 70 70 84" />
    <g transform="translate(300 268)">
      <rect className="art-card" width="220" height="100" rx="14" />
      <circle className="art-key" cx="42" cy="50" r="13" />
      <path className="art-key" d="M55 50h44M85 50v12M95 50v9" />
      <rect className="art-strong" x="118" y="34" width="78" height="9" rx="4.5" />
      <rect className="art-mid" x="118" y="54" width="56" height="8" rx="4" />
    </g>
  </svg>
)

// Architecture d'API : un client, l'API protégée, ses deux dépendances.
const Stack = () => (
  <svg viewBox="80 6 360 362" aria-hidden="true">
    <path className="art-link" d="M260 70v54M190 256v-22M330 256v-22" />
    <rect className="art-surface" x="190" y="22" width="140" height="48" rx="24" />
    <circle className="art-accent-soft" cx="218" cy="46" r="10" />
    <rect className="art-mid" x="238" y="42" width="68" height="8" rx="4" />
    <rect className="art-card" x="110" y="124" width="300" height="110" rx="16" />
    <rect className="art-strong" x="132" y="146" width="84" height="10" rx="5" />
    {[172, 198].map((y, i) => (
      <g key={y}>
        <rect className="art-accent-soft" x="132" y={y} width="40" height="18" rx="9" />
        <rect className="art-mid" x="184" y={y + 5} width={i ? 90 : 126} height="8" rx="4" />
        <circle className="art-ok" cx="332" cy={y + 9} r="4.5" />
      </g>
    ))}
    <circle className="art-accent" cx="372" cy="150" r="17" />
    <path className="art-check" d="M364 150l6 6 11-12" />
    <rect className="art-surface" x="110" y="256" width="160" height="96" rx="14" />
    <rect className="art-strong" x="130" y="276" width="60" height="9" rx="4.5" />
    <rect className="art-panel-2" x="130" y="298" width="120" height="12" rx="6" />
    <rect className="art-panel-2" x="130" y="320" width="120" height="12" rx="6" />
    <rect className="art-surface" x="290" y="256" width="120" height="96" rx="14" />
    <rect className="art-strong" x="308" y="276" width="46" height="9" rx="4.5" />
    <rect className="art-accent-soft" x="308" y="300" width="22" height="34" rx="6" />
    <rect className="art-accent-soft" x="338" y="300" width="22" height="34" rx="6" />
    <rect className="art-dim" x="368" y="300" width="22" height="34" rx="6" />
  </svg>
)

const FIGURES = { api: Api, mobile: Mobile, web: Web, code: Code, stack: Stack }

export default function Figure({ name }) {
  const Drawing = FIGURES[name]
  return <Drawing />
}
