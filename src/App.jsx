import { useEffect, useState } from 'react'
import {
  profile, about, stats, experience, projects, skills,
  education, certifications, languages,
} from './data.js'
import { techIcons, darkIcons } from './icons.js'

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

const NAV = [
  { id: 'sobre-mi', label: 'Sobre mí' },
  { id: 'experiencia', label: 'Experiencia' },
  { id: 'proyectos', label: 'Proyectos' },
  { id: 'habilidades', label: 'Habilidades' },
  { id: 'contacto', label: 'Contacto' },
]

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
    NAV.forEach(({ id }) => {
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
  }
  return (
    <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
      {paths[name]}
    </svg>
  )
}

function Header() {
  const [theme, toggleTheme] = useTheme()
  const [open, setOpen] = useState(false)
  const active = useActiveSection()

  return (
    <header className="header">
      <div className="container header__inner">
        <a href="#inicio" className="brand" onClick={() => setOpen(false)}>
          <span className="brand__mark">GL</span>
          <span className="brand__name">{profile.shortName}</span>
        </a>
        <nav className={`nav ${open ? 'nav--open' : ''}`} aria-label="Principal">
          {NAV.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              className={active === id ? 'is-active' : ''}
              onClick={() => setOpen(false)}
            >
              {label}
            </a>
          ))}
        </nav>
        <div className="header__actions">
          <button
            className="icon-btn"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Activar modo claro' : 'Activar modo oscuro'}
            title={theme === 'dark' ? 'Modo claro' : 'Modo oscuro'}
          >
            <Icon name={theme === 'dark' ? 'sun' : 'moon'} />
          </button>
          <button
            className="icon-btn menu-btn"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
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

function Hero() {
  return (
    <section id="inicio" className="hero">
      <div className="container">
        <p className="hero__location"><Icon name="pin" /> {profile.location}</p>
        <h1 className="hero__title">
          Hola, soy <span className="accent">{profile.shortName}</span>.
        </h1>
        <p className="hero__role">{profile.role}</p>
        <p className="hero__tagline">{profile.tagline}</p>
        <div className="hero__cta">
          <a href="#proyectos" className="btn btn--primary">Ver proyectos</a>
          <a href="#contacto" className="btn btn--ghost">Contactar</a>
        </div>
      </div>
    </section>
  )
}

function About() {
  return (
    <Section id="sobre-mi" kicker="01" title="Sobre mí">
      <div className="about">
        <div className="about__text">
          {about.map((p) => <p key={p}>{p}</p>)}
        </div>
        <dl className="stats">
          {stats.map((s) => (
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

function Experience() {
  return (
    <Section id="experiencia" kicker="02" title="Experiencia">
      <ol className="timeline">
        {experience.map((job) => (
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

function Projects() {
  return (
    <Section id="proyectos" kicker="03" title="Proyectos">
      <div className="grid">
        {projects.map((p) => (
          <article key={p.title} className="card">
            <p className="card__context">{p.context}</p>
            <h3 className="card__title">{p.title}</h3>
            <p>{p.description}</p>
            <ul className="bullets bullets--compact">
              {p.highlights.map((h) => <li key={h}>{h}</li>)}
            </ul>
            <ul className="tags" aria-label="Tecnologías">
              {p.tags.map((t) => <TechTag key={t} name={t} />)}
            </ul>
          </article>
        ))}
      </div>
    </Section>
  )
}

function Skills() {
  return (
    <Section id="habilidades" kicker="04" title="Habilidades">
      <div className="skills">
        {skills.map((s) => (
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
          <h3 className="card__title">Formación</h3>
          <ul className="plain">
            {education.map((e) => (
              <li key={e.title}>
                <strong>{e.title}</strong>
                <span>{e.place} · {e.period}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="card">
          <h3 className="card__title">Certificaciones</h3>
          <ul className="bullets bullets--compact">
            {certifications.map((c) => <li key={c}>{c}</li>)}
          </ul>
        </div>
        <div className="card">
          <h3 className="card__title">Idiomas</h3>
          <ul className="plain">
            {languages.map((l) => (
              <li key={l.name}><strong>{l.name}</strong><span>{l.level}</span></li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  )
}

function Contact() {
  const links = [
    { icon: 'mail', label: profile.email, href: `mailto:${profile.email}` },
    { icon: 'github', label: 'GitHub', href: profile.github },
    profile.linkedin && { icon: 'linkedin', label: 'LinkedIn', href: profile.linkedin },
  ].filter(Boolean)

  return (
    <Section id="contacto" kicker="05" title="Contacto">
      <div className="contact">
        <p className="contact__lead">
          ¿Tienes un proyecto o una oportunidad en mente? Escríbeme y conversamos.
        </p>
        <a href={`mailto:${profile.email}`} className="btn btn--primary btn--lg">
          <Icon name="mail" /> Escríbeme un correo
        </a>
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
  return (
    <>
      <a href="#sobre-mi" className="skip-link">Saltar al contenido</a>
      <Header />
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <footer className="footer">
        <div className="container">
          © {new Date().getFullYear()} {profile.name}. Hecho con React y Vite.
        </div>
      </footer>
    </>
  )
}
