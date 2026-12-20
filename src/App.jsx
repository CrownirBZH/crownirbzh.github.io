import { useEffect, useRef, useState } from 'react'
import External from './components/External.jsx'
import HeroArt from './components/HeroArt.jsx'
import { ArrowIcon } from './components/Icons.jsx'
import Legal from './components/Legal.jsx'
import { content, site } from './content.js'
import { href, routeFor, sectionFromPath, sectionHref } from './routes.js'

// Convention des liens : « → » après un lien qui ouvre un email, « ↗ » après
// un lien externe. Les deux signes sont décoratifs (masqués aux lecteurs
// d'écran).

// Année figée à la compilation (voir vite.config.js) : le HTML prérendu et le
// navigateur affichent ainsi exactement la même valeur.
const YEAR = __BUILD_YEAR__

const NAV_SECTIONS = ['pentest', 'reverse', 'dev', 'about']

// Chaque page (accueil, mentions légales) existe dans chaque langue sous sa
// propre URL : `route` vient de src/routes.js et décide de tout l'affichage.
export default function App({ route }) {
  const lang = route.lang
  const isLegal = route.page === 'legal'
  const t = content[lang]
  const mailto = `mailto:${site.email}?subject=${encodeURIComponent(t.contact.subject)}&body=${encodeURIComponent(t.contact.body.join('\r\n'))}`
  const homeHref = href(route, routeFor(lang, 'home'))
  // Liens vers les sections de l'accueil : de vraies adresses, sans « # ».
  const links = { home: homeHref }
  for (const id of [...NAV_SECTIONS, 'contact']) links[id] = sectionHref(route, id)

  // Sur l'accueil : à l'ouverture d'une adresse de section (/pentest) et
  // quand le visiteur utilise Précédent / Suivant, aller à la bonne section.
  useEffect(() => {
    if (isLegal) return
    const sync = (event) => {
      // Une ancre (#main, lien d'évitement) est gérée par le navigateur.
      if (window.location.hash) return
      const id = sectionFromPath(window.location.pathname, lang)
      // Au chargement direct, on défile sans déplacer le focus : le lien
      // d'évitement reste le premier arrêt de tabulation.
      scrollToSection(id, 'instant', Boolean(event))
    }
    if (sectionFromPath(window.location.pathname, lang)) sync()
    window.addEventListener('popstate', sync)
    return () => window.removeEventListener('popstate', sync)
  }, [isLegal, lang])

  // Clic sur un lien de section depuis l'accueil : on défile sans recharger
  // la page et l'adresse devient celle du lien. Depuis une autre page, le
  // lien se comporte normalement.
  const onNavigate = (event, id) => {
    if (isLegal || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
      return
    event.preventDefault()
    const url = event.currentTarget.href
    if (url !== window.location.href) window.history.pushState(null, '', url)
    scrollToSection(id)
  }

  return (
    <>
      <a className="skip" href="#main">
        {t.nav.skip}
      </a>
      <Header t={t} route={route} links={links} onNavigate={onNavigate} />
      <main id="main" tabIndex={-1}>
        {isLegal ? <Legal t={t} homeHref={homeHref} /> : <Home t={t} mailto={mailto} />}
      </main>
      <Footer t={t} route={route} links={links} mailto={mailto} onNavigate={onNavigate} />
    </>
  )
}

// `id` nul : haut de page. Sans `behavior`, le défilement suit le réglage CSS
// (doux, ou immédiat si le visiteur a demandé moins d'animations).
// Après un clic, le focus suit le défilement : au clavier, la tabulation
// reprend dans la section atteinte, et un lecteur d'écran annonce son titre.
function scrollToSection(id, behavior, moveFocus = true) {
  const options = behavior ? { behavior } : {}
  const target = document.getElementById(id ?? 'top')
  if (!id) window.scrollTo({ top: 0, ...options })
  else target?.scrollIntoView(options)
  if (moveFocus) target?.focus({ preventScroll: true })
}

function Brand({ t, links, onNavigate }) {
  return (
    <a
      className="brand"
      href={links.home}
      aria-label={t.nav.homeLabel}
      onClick={(event) => onNavigate(event, null)}
    >
      <span className="brand__first">{site.firstName}</span>{' '}
      <span className="brand__last">{site.lastName}</span>
    </a>
  )
}

function Header({ t, route, links, onNavigate }) {
  // Filet sous l'en-tête dès que la page a défilé : un repère de 8 px posé
  // en haut du document sort de la fenêtre. IntersectionObserver plutôt
  // qu'un écouteur « scroll » : aucune mesure pendant le défilement.
  const sentinel = useRef(null)
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const node = sentinel.current
    if (!node || !('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(([entry]) => setScrolled(!entry.isIntersecting))
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  // Partie de l'accueil en cours de lecture, mise en avant dans le menu :
  // celle qui traverse une bande située vers 40 % de la hauteur de la
  // fenêtre. IntersectionObserver, sans mesure au défilement.
  const [current, setCurrent] = useState(null)
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const targets = NAV_SECTIONS.map((id) => document.getElementById(id)).filter(Boolean)
    if (!targets.length) return
    const visible = new Set()
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id)
          else visible.delete(entry.target.id)
        }
        setCurrent(NAV_SECTIONS.find((id) => visible.has(id)) ?? null)
      },
      { rootMargin: '-40% 0px -55% 0px' },
    )
    for (const target of targets) observer.observe(target)
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <div className="header-sentinel" ref={sentinel} aria-hidden="true" />
      <header className={`header${scrolled ? ' is-scrolled' : ''}`}>
        <div className="container header__inner">
          <Brand t={t} links={links} onNavigate={onNavigate} />
          <nav className="nav" aria-label={t.nav.label}>
            <ul>
              {NAV_SECTIONS.map((id) => (
                <li key={id}>
                  <a
                    href={links[id]}
                    aria-current={current === id ? 'location' : undefined}
                    onClick={(event) => onNavigate(event, id)}
                  >
                    {t.nav[id]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="header__actions">
            <nav className="lang" aria-label={t.nav.langLabel}>
              <ul>
                {Object.keys(content).map((code) => {
                  const active = route.lang === code
                  return (
                    <li key={code}>
                      <a
                        href={href(route, routeFor(code, route.page))}
                        hrefLang={code}
                        lang={code}
                        className={active ? 'is-active' : undefined}
                        aria-label={`${code.toUpperCase()} ${site.languages[code]}`}
                        aria-current={active ? 'true' : undefined}
                      >
                        {code.toUpperCase()}
                      </a>
                    </li>
                  )
                })}
              </ul>
            </nav>
            <a
              className="btn btn--primary btn--sm"
              href={links.contact}
              onClick={(event) => onNavigate(event, 'contact')}
            >
              {t.nav.cta}
            </a>
          </div>
        </div>
      </header>
    </>
  )
}

// Valeur d'une fiche (clé / valeur) : texte simple, ou lien externe quand
// `link` désigne une adresse de `site`.
function FactValue({ t, item }) {
  if (!item.link) return item.v
  return (
    <External
      className="link"
      href={site[item.link]}
      text={item.v}
      hint={item.hint}
      newWindow={t.nav.newWindow}
    />
  )
}

// Fiche clé / valeur.
function Facts({ t, items, className }) {
  return (
    <dl className={className}>
      {items.map((item) => (
        <div key={item.k}>
          <dt>{item.k}</dt>
          <dd>
            <FactValue t={t} item={item} />
          </dd>
        </div>
      ))}
    </dl>
  )
}

// Titre de section, suivi du libellé de la prestation en sous-titre. Les
// deux font partie du <h2> : le titre contient ainsi les mots qui décrivent
// la prestation. Le séparateur masqué à l'écran les sépare pour les lecteurs
// d'écran, les modes lecture et les robots qui ne lisent que le texte.
function SectionTitle({ t, name, title, subtitle }) {
  return (
    <h2>
      {/* Nom de la partie, le même mot que dans le menu : on sait toujours
          où l'on est dans la page. */}
      <span className="section__name">{name}</span>
      <span className="sr-only">{t.nav.sep}</span>
      <br className="reader-break" />
      {title}
      {subtitle && (
        <>
          {/* Après un titre qui finit par . ! ou ?, une simple espace :
              sinon le texte extrait donne « expliquer. : ». */}
          <span className="sr-only">{/[.!?]$/.test(title) ? ' ' : t.nav.sep}</span>
          <br className="reader-break" />
          <span className="subtitle">{subtitle}</span>
        </>
      )}
    </h2>
  )
}

function Home({ t, mailto }) {
  const faqItems = t.faq.items.filter((item) => !item.draft)
  // Lignes du message pré-rempli qui attendent une réponse (« … : »).
  const checklist = t.contact.body.filter((line) => /:$/.test(line)).map((line) => line.replace(/\s*:$/, ''))

  return (
    <>
      <section className="hero" id="top" tabIndex={-1}>
        <div className="container hero__inner">
          <div className="hero__main">
            {/* Seconde moitié du titre en violet sur téléphone (sans effet
                sur grand écran). */}
            <h1>
              {/* L'espace reste dans le même nœud texte que la première moitié :
                  sinon React les sépare par un commentaire et Chrome colle
                  les deux moitiés dans le nom accessible. */}
              {`${t.hero.title[0]} `}
              <span className="hero__accent">{t.hero.title[1]}</span>
            </h1>
            <p className="lead">{t.hero.lead}</p>
            <div className="actions">
              <a className="btn btn--primary" href={mailto}>
                {t.hero.primary}
                <ArrowIcon />
              </a>
            </div>
          </div>
          <HeroArt />
        </div>
      </section>

      {/* Sur ordinateur et tablette, chaque partie fait exactement la
          hauteur de l'écran sous l'en-tête. Au-delà de 960 px, titre et
          contenu forment un seul bloc centré dans la hauteur ; entre 561 et
          960 px, le titre reste en haut et le contenu est centré dessous ;
          sur téléphone, chaque partie a la hauteur de son contenu (voir
          .screen). */}

      {/* Pentest, écran 1 : les offres, puis ce que contient le rapport. */}
      <section className="section" id="pentest" tabIndex={-1}>
        <div className="screen">
          <div className="container">
            <div className="screen__head">
              <SectionTitle t={t} name={t.nav.pentest} title={t.pentest.title} subtitle={t.pentest.eyebrow} />
              <p className="lead">{t.pentest.lead}</p>
            </div>
            <ul className="offers">
              {t.pentest.cards.map((card) => (
                <li key={card.title}>
                  <h3>{card.title}</h3>
                  <p>{card.text}</p>
                </li>
              ))}
            </ul>
            <div>
              <h3 className="subhead">{t.pentest.report.title}</h3>
              <ul className="report">
                {t.pentest.report.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Pentest, écran 2 : le déroulé d'une mission, sur une bande de
            couleur. Une vraie suite d'étapes : lecture verticale, points
            reliés. */}
        <div className="screen screen--split band">
          <div className="container">
            <h3 className="subhead">{t.pentest.method.title}</h3>
            <ol className="steps">
              {t.pentest.method.steps.map((step) => (
                <li key={step.name}>
                  <h4>{step.name}</h4>
                  <p>{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Rétro-ingénierie : le texte d'introduction en grand, puis les trois
          cibles. */}
      <section className="section screen section--tint" id="reverse" tabIndex={-1}>
        <div className="container">
          <div className="screen__head">
            <SectionTitle t={t} name={t.nav.reverse} title={t.reverse.title} subtitle={t.reverse.eyebrow} />
          </div>
          <p className="statement">{t.reverse.lead}</p>
          <ul className="targets">
            {t.reverse.items.map((item) => (
              <li key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Développement : titre à gauche, fiche technique à droite sur grand
          écran. */}
      <section className="section screen screen--split" id="dev" tabIndex={-1}>
        <div className="container">
          <div className="screen__head">
            <SectionTitle t={t} name={t.nav.dev} title={t.dev.title} subtitle={t.dev.eyebrow} />
            <p className="lead">{t.dev.lead}</p>
          </div>
          <Facts t={t} items={t.dev.spec} className="spec" />
        </div>
      </section>

      {/* À propos : texte suivi à gauche, registre des faits confirmés à
          droite (l'un sous l'autre sur petit écran). */}
      <section className="section screen section--tint" id="about" tabIndex={-1}>
        <div className="container">
          <div className="screen__head">
            <SectionTitle t={t} name={t.nav.about} title={t.about.title} />
          </div>
          <div className="about">
            <div>
              <p className="about__intro">{t.about.intro}</p>
              {t.about.paragraphs.map((p) => (
                <p className="about__text" key={p}>
                  {p}
                </p>
              ))}
            </div>
            <div>
              <Facts t={t} items={t.about.register} className="spec register" />
              <ul className="links">
                <li>
                  <External
                    className="link"
                    href={site.linkedin}
                    newWindow={t.nav.newWindow}
                    text={t.about.linkedin}
                  />
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ : tout est lisible sans clic. Titre à gauche, questions à
          droite sur grand écran. */}
      {faqItems.length > 0 && (
        <section className="section screen screen--split" id="faq" tabIndex={-1}>
          <div className="container">
            <div className="screen__head">
              <SectionTitle t={t} name={t.nav.faq} title={t.faq.title} />
            </div>
            <div className="faq">
              {faqItems.map((item) => (
                <div className="faq__item" key={item.q}>
                  <h3>{item.q}</h3>
                  <p>{item.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Dernier écran : seul aplat sombre de la page. */}
      <section className="contact screen screen--split" id="contact" tabIndex={-1}>
        <div className="container">
          <div className="screen__head">
            <SectionTitle t={t} name={t.nav.contact} title={t.contact.title} />
            <p className="lead">{t.contact.lead}</p>
          </div>
          <div>
            <p className="contact__checklist-intro">{t.contact.checklist}</p>
            <ul className="checklist">
              {checklist.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
            {/* Simple lien vers l'adresse, sans objet ni texte pré-rempli. */}
            <ul className="actions contact__actions">
              <li>
                <a className="btn btn--light" href={`mailto:${site.email}`}>
                  {t.contact.button}
                  <ArrowIcon />
                </a>
              </li>
              <li>
                <External
                  className="link"
                  href={site.linkedin}
                  newWindow={t.nav.newWindow}
                  text={t.contact.linkedin}
                />
              </li>
            </ul>
          </div>
        </div>
      </section>
    </>
  )
}

function Footer({ t, route, links, mailto, onNavigate }) {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div>
          <Brand t={t} links={links} onNavigate={onNavigate} />
          <p>{t.footer.tagline}</p>
        </div>
        <nav className="footer__nav" aria-label={t.footer.sections}>
          <ul>
            {NAV_SECTIONS.map((id) => (
              <li key={id}>
                <a href={links[id]} onClick={(event) => onNavigate(event, id)}>
                  {t.nav[id]}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <ul className="footer__links">
          <li>
            <a href={mailto}>
              {site.email}
              <span aria-hidden="true"> →</span>
            </a>
          </li>
          <li>
            <External href={site.linkedin} newWindow={t.nav.newWindow} text={t.footer.linkedin} />
          </li>
          <li>
            <a href={href(route, routeFor(route.lang, 'legal'))}>{t.footer.legal}</a>
          </li>
        </ul>
      </div>
      <div className="container footer__bottom">
        <p>
          © {YEAR} {site.name}. {t.footer.rights}
        </p>
        <p>{t.footer.privacy}</p>
      </div>
    </footer>
  )
}
