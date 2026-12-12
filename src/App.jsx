import { useEffect, useRef, useState } from 'react'
import es from './content/es.js'
import en from './content/en.js'
import { techIcons, darkIcons } from './icons.js'

const CONTENT = { es, en }
const SECTIONS = [
  { id: 'sobre-mi', key: 'about' },
  { id: 'experiencia', key: 'experience' },
  { id: 'proyectos', key: 'projects' },
  { id: 'habilidades', key: 'skills' },
  { id: 'contacto', key: 'contact' },
]

function readStoredLang() {
  try {
    const l = localStorage.getItem('lang')
    return l === 'es' || l === 'en' ? l : null
  } catch {
    return null
  }
}

function useLanguage() {
  const [stored] = useState(readStoredLang)
  const [lang, setLang] = useState(
    () => stored || (navigator.language?.startsWith('en') ? 'en' : 'es'),
  )
  const [chosen, setChosen] = useState(Boolean(stored))

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = CONTENT[lang].ui.title
  }, [lang])

  const choose = (l) => {
    setLang(l)
    setChosen(true)
    try { localStorage.setItem('lang', l) } catch { /* sin almacenamiento */ }
  }
  return { lang, chosen, choose }
}

function useTheme() {
  const [theme, setTheme] = useState(
    () => document.documentElement.dataset.theme || 'light',
  )
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('theme', theme)
  }, [theme])
  return [theme, () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))]
}

function useActiveSection() {
  const [active, setActive] = useState('')
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id))
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])
  return active
}

function Icon({ name }) {
  const paths = {
    sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></>,
    moon: <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />,
    menu: <path d="M4 6h16M4 12h16M4 18h16" />,
    close: <path d="M6 6l12 12M18 6L6 18" />,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>,
    github: <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />,
    linkedin: <><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></>,
    pin: <><path d="M12 22s7-6.1 7-12a7 7 0 0 0-14 0c0 5.9 7 12 7 12z" /><circle cx="12" cy="10" r="2.5" /></>,
    globe: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" /></>,
  }
  return (
    <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
      {paths[name]}
    </svg>
  )
}

function TechTag({ name }) {
  const src = techIcons[name]
  return (
    <li>
      {src && (
        <img
          src={src}
          alt=""
          className={`tech-icon ${darkIcons.has(src) ? 'tech-icon--dark' : ''}`}
          width="16"
          height="16"
          loading="lazy"
        />
      )}
      {name}
    </li>
  )
}

function LanguageDialog({ open, onChoose }) {
  const ref = useRef(null)
  useEffect(() => {
    const d = ref.current
    if (open && d && !d.open) d.showModal()
    if (!open && d?.open) d.close()
  }, [open])

  return (
    <dialog
      ref={ref}
      className="lang-dialog"
      aria-labelledby="lang-dialog-title"
      onCancel={(e) => e.preventDefault()}
    >
      <span className="lang-dialog__icon"><Icon name="globe" /></span>
      <h2 id="lang-dialog-title">
        Elige tu idioma
        <span>Choose your language</span>
      </h2>
      <div className="lang-dialog__options">
        <button className="lang-option" onClick={() => onChoose('es')} lang="es" autoFocus>
          <strong>Español</strong>
          <span>Ver en español</span>
        </button>
        <button className="lang-option" onClick={() => onChoose('en')} lang="en">
          <strong>English</strong>
          <span>View in English</span>
        </button>
      </div>
    </dialog>
  )
}

function Header({ t, lang, onLang }) {
  const [theme, toggleTheme] = useTheme()
  const [open, setOpen] = useState(false)
  const active = useActiveSection()
  const other = lang === 'es' ? 'en' : 'es'

  return (
    <header className="header">
      <div className="container header__inner">
        <a href="#inicio" className="brand" onClick={() => setOpen(false)}>
          <span className="brand__mark">GL</span>
          <span className="brand__name">{t.profile.shortName}</span>
        </a>
        <nav className={`nav ${open ? 'nav--open' : ''}`} aria-label={t.ui.navLabel}>
          {SECTIONS.map(({ id, key }) => (
            <a
              key={id}
              href={`#${id}`}
              className={active === id ? 'is-active' : ''}
              onClick={() => setOpen(false)}
            >
              {t.ui.nav[key]}
            </a>
          ))}
        </nav>
        <div className="header__actions">
          <button
            className="icon-btn lang-btn"
            onClick={() => onLang(other)}
            aria-label={t.ui.switchLang}
            title={t.ui.switchLang}
            lang={other}
          >
            {other.toUpperCase()}
          </button>
          <button
            className="icon-btn"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? t.ui.themeToLight : t.ui.themeToDark}
            title={theme === 'dark' ? t.ui.themeToLight : t.ui.themeToDark}
          >
            <Icon name={theme === 'dark' ? 'sun' : 'moon'} />
          </button>
          <button
            className="icon-btn menu-btn"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? t.ui.closeMenu : t.ui.openMenu}
            aria-expanded={open}
          >
            <Icon name={open ? 'close' : 'menu'} />
          </button>
        </div>
      </div>
    </header>
  )
}

function Section({ id, title, kicker, children }) {
  return (
    <section id={id} className="section">
      <div className="container">
        <p className="kicker">{kicker}</p>
        <h2 className="section__title">{title}</h2>
        {children}
      </div>
    </section>
  )
}

function Hero({ t }) {
  const { profile, ui } = t
  return (
    <section id="inicio" className="hero">
      <div className="container">
        <p className="hero__location"><Icon name="pin" /> {profile.location}</p>
        <h1 className="hero__title">
          {ui.greeting} <span className="accent">{profile.shortName}</span>.
        </h1>
        <p className="hero__role">{profile.role}</p>
        <p className="hero__tagline">{profile.tagline}</p>
        <div className="hero__cta">
          <a href="#proyectos" className="btn btn--primary">{ui.ctaProjects}</a>
          <a href="#contacto" className="btn btn--ghost">{ui.ctaContact}</a>
        </div>
      </div>
    </section>
  )
}

function About({ t }) {
  return (
    <Section id="sobre-mi" kicker="01" title={t.ui.nav.about}>
      <div className="about">
        <div className="about__text">
          {t.about.map((p) => <p key={p}>{p}</p>)}
        </div>
        <dl className="stats">
          {t.stats.map((s) => (
            <div key={s.label} className="stat">
              <dt>{s.label}</dt>
              <dd>{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  )
}

function Experience({ t }) {
  return (
    <Section id="experiencia" kicker="02" title={t.ui.nav.experience}>
      <ol className="timeline">
        {t.experience.map((job) => (
          <li key={job.company + job.period} className="timeline__item">
            <div className="timeline__head">
              <h3>{job.role}</h3>
              <span className="timeline__period">{job.period}</span>
            </div>
            <p className="timeline__company">{job.company}</p>
            <ul className="bullets">
              {job.points.map((pt) => <li key={pt}>{pt}</li>)}
            </ul>
          </li>
        ))}
      </ol>
    </Section>
  )
}

function Projects({ t }) {
  return (
    <Section id="proyectos" kicker="03" title={t.ui.nav.projects}>
      <div className="grid">
        {t.projects.map((p) => (
          <article key={p.title} className="card">
            <p className="card__context">{p.context}</p>
            <h3 className="card__title">{p.title}</h3>
            <p>{p.description}</p>
            <ul className="bullets bullets--compact">
              {p.highlights.map((h) => <li key={h}>{h}</li>)}
            </ul>
            <ul className="tags" aria-label={t.ui.techLabel}>
              {p.tags.map((tag) => <TechTag key={tag} name={tag} />)}
            </ul>
          </article>
        ))}
      </div>
    </Section>
  )
}

function Skills({ t }) {
  const { ui } = t
  return (
    <Section id="habilidades" kicker="04" title={ui.nav.skills}>
      <div className="skills">
        {t.skills.map((s) => (
          <div key={s.group} className="skills__group">
            <h3>{s.group}</h3>
            <ul className="tags">
              {s.items.map((i) => <TechTag key={i} name={i} />)}
            </ul>
          </div>
        ))}
      </div>
      <div className="extras">
        <div className="card">
          <h3 className="card__title">{ui.education}</h3>
          <ul className="plain">
            {t.education.map((e) => (
              <li key={e.title}>
                <strong>{e.title}</strong>
                <span>{e.place} · {e.period}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="card">
          <h3 className="card__title">{ui.training}</h3>
          <ul className="plain">
            {t.training.map((c) => (
              <li key={c.title}>
                <strong>{c.title}</strong>
                <span>{c.place} · {c.period}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="card">
          <h3 className="card__title">{ui.certifications}</h3>
          <ul className="bullets bullets--compact">
            {t.certifications.map((c) => <li key={c}>{c}</li>)}
          </ul>
        </div>
        <div className="card">
          <h3 className="card__title">{ui.languages}</h3>
          <ul className="plain">
            {t.languages.map((l) => (
              <li key={l.name}><strong>{l.name}</strong><span>{l.level}</span></li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  )
}

function Contact({ t }) {
  const { profile, ui } = t
  const links = [
    { icon: 'mail', label: profile.email, href: `mailto:${profile.email}` },
    { icon: 'github', label: 'GitHub', href: profile.github },
    profile.linkedin && { icon: 'linkedin', label: 'LinkedIn', href: profile.linkedin },
  ].filter(Boolean)

  return (
    <Section id="contacto" kicker="05" title={ui.nav.contact}>
      <div className="contact">
        <p className="contact__lead">{ui.contactLead}</p>
        <a href={`mailto:${profile.email}`} className="btn btn--primary btn--lg">
          <Icon name="mail" /> {ui.contactCta}
        </a>
        {profile.linkedin && (
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn btn--ghost btn--lg contact__linkedin">
            <Icon name="linkedin" /> LinkedIn
          </a>
        )}
        <ul className="contact__links">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} target={l.icon === 'mail' ? undefined : '_blank'} rel="noreferrer">
                <Icon name={l.icon} /> {l.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}

export default function App() {
  const { lang, chosen, choose } = useLanguage()
  const t = CONTENT[lang]

  return (
    <>
      <LanguageDialog open={!chosen} onChoose={choose} />
      <a href="#sobre-mi" className="skip-link">{t.ui.skip}</a>
      <Header t={t} lang={lang} onLang={choose} />
      <main>
        <Hero t={t} />
        <About t={t} />
        <Experience t={t} />
        <Projects t={t} />
        <Skills t={t} />
        <Contact t={t} />
      </main>
      <footer className="footer">
        <div className="container">
          © {new Date().getFullYear()} {t.profile.name}. {t.ui.footer}
        </div>
      </footer>
    </>
  )
}
