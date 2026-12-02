import { useEffect, useRef, useState } from 'react'
import External from './components/External.jsx'
import Figure from './components/Figures.jsx'
import HeroRibbon from './components/HeroRibbon.jsx'
import { ArrowIcon, LinkedInIcon, Logo, MailIcon, ScrollIcon } from './components/Icons.jsx'
import Legal from './components/Legal.jsx'
import Reveal from './components/Reveal.jsx'
import { content, site } from './content.js'
import { href, routeFor, sectionFromPath, sectionHref } from './routes.js'

// Convention des liens : « → » après un lien qui ouvre un email, « ↗ » après
// un lien externe. Les deux signes sont décoratifs (masqués aux lecteurs
// d'écran).

// Année figée à la compilation (voir vite.config.js) : le HTML prérendu et le
// navigateur affichent ainsi exactement la même valeur.
const YEAR = __BUILD_YEAR__

// Illustration de chaque carte de la section pentest, dans l'ordre de
// content.js.
const PENTEST_FIGURES = ['api', 'mobile', 'web']

// Repli du fondu au défilement : fraction de la hauteur de fenêtre au bout
// de laquelle le bloc de titre a disparu. Même valeur que dans index.css
// (60svh).
const HERO_FADE_END = 0.6
const HERO_EFFECT_QUERY =
  '(min-width: 961px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)'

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

  // Signale à index.html que l'application a bien démarré (sinon la classe
  // « js » est retirée et plus rien ne reste masqué).
  useEffect(() => {
    window.__appReady = true
  }, [])

  // Sur l'accueil : à l'ouverture d'une adresse de section (/pentest) et
  // quand le visiteur utilise Précédent / Suivant, aller à la bonne section.
  useEffect(() => {
    if (isLegal) return
    const sync = () => {
      // Une ancre (#main, lien d'évitement) est gérée par le navigateur.
      if (window.location.hash) return
      scrollToSection(sectionFromPath(window.location.pathname, lang), 'instant')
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
        {isLegal ? (
          <Legal t={t} homeHref={homeHref} />
        ) : (
          <Home t={t} mailto={mailto} links={links} onNavigate={onNavigate} />
        )}
      </main>
      <Footer t={t} route={route} links={links} onNavigate={onNavigate} />
    </>
  )
}

// `id` nul : haut de page. Sans `behavior`, le défilement suit le réglage CSS
// (doux, ou immédiat si le visiteur a demandé moins d'animations).
// Le focus suit le défilement : au clavier, la tabulation reprend dans la
// section atteinte, et un lecteur d'écran annonce son titre.
function scrollToSection(id, behavior) {
  const options = behavior ? { behavior } : {}
  const target = document.getElementById(id ?? 'top')
  if (!id) window.scrollTo({ top: 0, ...options })
  else target?.scrollIntoView(options)
  target?.focus({ preventScroll: true })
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
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`header${scrolled ? ' is-scrolled' : ''}`}>
      <div className="container header__inner">
        <Brand t={t} links={links} onNavigate={onNavigate} />
        <nav className="nav" aria-label={t.nav.label}>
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
  )
}

function Home({ t, mailto, links, onNavigate }) {
  const faqItems = t.faq.items.filter((item) => !item.draft)
  const copyRef = useRef(null)

  // Au défilement, le bloc de titre du premier écran descend moins vite que
  // la page et s'efface peu à peu. C'est le CSS qui s'en charge, calé
  // directement sur le défilement (voir « hero-drift » dans index.css) : le
  // navigateur l'anime sans passer par ce script, donc sans saccade.
  // Ce qui suit n'est qu'un repli pour les navigateurs qui ne connaissent
  // pas encore ces animations : un simple fondu, sans décalage, car un
  // décalage recalculé par script est toujours en retard sur le défilement.
  useEffect(() => {
    const hero = copyRef.current?.closest('.hero')
    if (!hero || window.CSS?.supports?.('animation-timeline: scroll()')) return
    // Même condition que dans index.css : ordinateur seulement, et pas si le
    // visiteur a demandé moins d'animations.
    if (!window.matchMedia?.(HERO_EFFECT_QUERY).matches) return
    let frame = 0
    const update = () => {
      frame = 0
      const fade = 1 - window.scrollY / (window.innerHeight * HERO_FADE_END)
      hero.style.setProperty('--hero-fade', Math.min(1, Math.max(0, fade)).toFixed(3))
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <>
      <section className="hero" id="top" tabIndex={-1}>
        <HeroRibbon />
        <div className="container hero__main">
          <div className="hero__copy" ref={copyRef}>
            <h1>
              {t.hero.title[0]} <span className="accent">{t.hero.title[1]}</span>
            </h1>
            <p className="lead">{t.hero.lead}</p>
            <ul className="actions">
              <li>
                <a className="btn btn--primary" href={mailto}>
                  {t.hero.primary}
                  <ArrowIcon />
                </a>
              </li>
              <li>
                <External
                  className="btn btn--ghost"
                  href={site.linkedin}
                  newWindow={t.nav.newWindow}
                  icon={<LinkedInIcon />}
                  text={t.hero.secondary}
                />
              </li>
            </ul>
          </div>
        </div>
        {/* Invitation à défiler : mène à la première section. */}
        <a
          className="scroll-cue"
          href={links.pentest}
          aria-label={t.nav.scroll}
          onClick={(event) => onNavigate(event, 'pentest')}
        >
          <ScrollIcon />
        </a>
      </section>

      <section className="section" id="pentest" tabIndex={-1}>
        <div className="container">
          <div className="intro">
            <SectionHead t={t} eyebrow={t.pentest.eyebrow} title={t.pentest.title} />
            <p className="lead">{t.pentest.lead}</p>
          </div>
          <div className="figs">
            {t.pentest.cards.map((card, i) => (
              <Reveal as="article" className="fig-card" key={card.title} delay={i * 80}>
                <div className="fig-card__art">
                  <Figure name={PENTEST_FIGURES[i]} />
                </div>
                <div className="fig-card__body">
                  <h3>{card.title}</h3>
                  <p>{card.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="actions section-cta">
            <a className="link" href={mailto}>
              {t.pentest.cta}
              <span aria-hidden="true"> →</span>
            </a>
          </div>
        </div>
      </section>

      {/* Le titre précède l'illustration dans le HTML ; sur grand écran,
          le CSS (.feature--flip) affiche l'illustration à gauche. */}
      <section className="section section--alt" id="reverse" tabIndex={-1}>
        <div className="container feature feature--flip">
          <div>
            <SectionHead t={t} {...t.reverse} />
            <Rows items={t.reverse.items} />
          </div>
          <Reveal className="feature__art">
            <Figure name="code" />
          </Reveal>
        </div>
      </section>

      <section className="section" id="dev" tabIndex={-1}>
        <div className="container feature">
          <div>
            <SectionHead t={t} {...t.dev} />
            <Rows items={t.dev.items} />
          </div>
          <Reveal className="feature__art">
            <Figure name="stack" />
          </Reveal>
        </div>
      </section>

      <section className="section section--alt" id="why" tabIndex={-1}>
        <div className="container">
          <Reveal as="h2">{t.why.title}</Reveal>
          <div className="notes">
            {t.why.cards.map((card, i) => (
              <Reveal as="article" className="note" key={card.title} delay={(i % 2) * 80}>
                <h3>{card.title}</h3>
                <p>{card.text}</p>
              </Reveal>
            ))}
          </div>
          <div className="actions section-cta">
            <a
              className="btn btn--primary"
              href={links.contact}
              onClick={(event) => onNavigate(event, 'contact')}
            >
              {t.why.cta}
            </a>
          </div>
        </div>
      </section>

      <section className="section" id="about" tabIndex={-1}>
        <div className="container about">
          <Reveal className="about__badge" aria-hidden="true">
            <Logo />
          </Reveal>
          <Reveal>
            <h2>
              <span className="eyebrow">{t.about.eyebrow}</span>
              <span className="sr-only">{t.nav.sep}</span>
              <br className="reader-break" />
              {t.about.title}
            </h2>
            {[t.about.intro, ...t.about.paragraphs].map((p) => (
              <p className="about__text" key={p}>
                {p}
              </p>
            ))}
            <div className="actions">
              <External
                className="link"
                href={site.linkedin}
                newWindow={t.nav.newWindow}
                text={t.about.linkedin}
              />
            </div>
          </Reveal>
        </div>
      </section>

      {faqItems.length > 0 && (
        <section className="section section--alt" id="faq" tabIndex={-1}>
          <div className="container split">
            <SectionHead t={t} {...t.faq} />
            <div className="faq">
              {faqItems.map((item) => (
                <Reveal as="article" className="faq__item" key={item.q}>
                  <h3>{item.q}</h3>
                  <p>{item.a}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section contact" id="contact" tabIndex={-1}>
        <div className="container">
          <Reveal className="cta">
            <h2>
              <span className="eyebrow">{t.contact.eyebrow}</span>
              <span className="sr-only">{t.nav.sep}</span>
              <br className="reader-break" />
              {t.contact.title}
            </h2>
            <p className="lead">{t.contact.lead}</p>
            <ul className="actions">
              <li>
                <a className="btn btn--primary" href={mailto}>
                  <MailIcon />
                  {t.contact.email}
                  <ArrowIcon />
                </a>
              </li>
              <li>
                <External
                  className="btn btn--ghost"
                  href={site.linkedin}
                  newWindow={t.nav.newWindow}
                  icon={<LinkedInIcon />}
                  text={t.contact.linkedin}
                />
              </li>
            </ul>
          </Reveal>
        </div>
      </section>
    </>
  )
}

// Liste réglée et numérotée (le numéro vient du CSS) : un titre et un texte
// par ligne.
function Rows({ items }) {
  return (
    <ol className="rows">
      {items.map((item, i) => (
        <Reveal as="li" key={item.title} delay={i * 80}>
          <h3>{item.title}</h3>
          <p>{item.text}</p>
        </Reveal>
      ))}
    </ol>
  )
}

// Le sur-titre fait partie du <h2> : le titre de section contient ainsi les
// mots qui décrivent la prestation, sans changer l'apparence. Le séparateur
// masqué à l'écran sépare les deux phrases pour les lecteurs d'écran, les
// modes lecture et les robots qui ne lisent que le texte.
function SectionHead({ t, eyebrow, title, lead }) {
  return (
    <Reveal className="section-head">
      <h2>
        <span className="eyebrow">{eyebrow}</span>
        <span className="sr-only">{t.nav.sep}</span>
        <br className="reader-break" />
        {title}
      </h2>
      {lead && <p className="lead">{lead}</p>}
    </Reveal>
  )
}

function Footer({ t, route, links, onNavigate }) {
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
            <a href={`mailto:${site.email}`}>
              {site.email}
              <span aria-hidden="true"> →</span>
            </a>
          </li>
          <li>
            <External href={site.linkedin} newWindow={t.nav.newWindow} text="LinkedIn" />
          </li>
          <li>
            <a href={href(route, routeFor(route.lang, 'legal'))}>{t.footer.legal}</a>
          </li>
        </ul>
      </div>
      <div className="container footer__bottom">
        © {YEAR} {site.name}. {t.footer.rights}
      </div>
    </footer>
  )
}
