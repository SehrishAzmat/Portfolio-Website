import { useEffect, useState, type ReactNode } from 'react'
import { about, education, experience, leadership, profile, projects, skills } from './data'

const sections = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'leadership', label: 'Leadership' },
  { id: 'contact', label: 'Contact' },
]

const base = import.meta.env.BASE_URL

function useTheme() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    const saved = localStorage.getItem('theme')
    if (saved === 'dark' || saved === 'light') return saved
    return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
  })
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('theme', theme)
  }, [theme])
  return [theme, () => setTheme(theme === 'dark' ? 'light' : 'dark')] as const
}

function Nav() {
  const [theme, toggle] = useTheme()
  const [open, setOpen] = useState(false)
  return (
    <header className="nav">
      <a href="#top" className="brand" onClick={() => setOpen(false)}>
        SA<span>.</span>
      </a>
      <button className="menu" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
        {open ? '\u2715' : '\u2630'}
      </button>
      <nav className={open ? 'open' : ''}>
        {sections.map((s) => (
          <a key={s.id} href={`#${s.id}`} onClick={() => setOpen(false)}>
            {s.label}
          </a>
        ))}
        <button className="theme" onClick={toggle} aria-label="Toggle colour theme">
          {theme === 'dark' ? '\u2600' : '\u263E'}
        </button>
      </nav>
    </header>
  )
}

function Hero() {
  return (
    <section id="top" className="hero">
      <p className="eyebrow">{profile.tagline}</p>
      <h1>{profile.name}</h1>
      <p className="role">{profile.role}</p>
      <p className="lead">{profile.intro}</p>
      <div className="actions">
        <a className="btn primary" href="#projects">See my work</a>
        <a className="btn" href={`${base}${profile.cv}`} download>Download CV</a>
        <a className="btn ghost" href="#contact">Get in touch</a>
      </div>
    </section>
  )
}

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="section">
      <h2>{title}</h2>
      {children}
    </section>
  )
}

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />

        <Section id="about" title="About me">
          <div className="about">
            <div>{about.map((p) => <p key={p}>{p}</p>)}</div>
            <aside className="card edu">
              <h3>Education</h3>
              <p className="strong">{education.degree}</p>
              <p>{education.school}</p>
              <p className="muted">{education.status}</p>
            </aside>
          </div>
        </Section>

        <Section id="experience" title="Experience">
          <ol className="timeline">
            {experience.map((e) => (
              <li key={e.role}>
                <div className="when">{e.period}</div>
                <h3>{e.role}</h3>
                <p className="org">{e.org}</p>
                <ul>{e.points.map((p) => <li key={p}>{p}</li>)}</ul>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="projects" title="Selected projects">
          <div className="projects">
            {projects.map((p) => (
              <article key={p.name} className="card project">
                <div className="project-head">
                  <span className="context">{p.context}</span>
                  <span className={`badge ${p.visibility}`}>
                    {p.visibility === 'public' ? 'Open source' : 'Private repo'}
                  </span>
                </div>
                <h3>{p.name}</h3>
                <p>{p.summary}</p>
                <ul>{p.highlights.map((h) => <li key={h}>{h}</li>)}</ul>
                <div className="tags">{p.stack.map((s) => <span key={s}>{s}</span>)}</div>
                {p.link ? (
                  <a className="more" href={p.link} target="_blank" rel="noreferrer">View code →</a>
                ) : (
                  <p className="note">{p.note}</p>
                )}
              </article>
            ))}
          </div>
        </Section>

        <Section id="skills" title="Skills">
          <div className="skills">
            {skills.map((g) => (
              <div key={g.group} className="card">
                <h3>{g.group}</h3>
                <div className="tags">{g.items.map((s) => <span key={s}>{s}</span>)}</div>
              </div>
            ))}
          </div>
        </Section>

        <Section id="leadership" title="Leadership">
          <div className="skills">
            {leadership.map((l) => (
              <div key={l.title} className="card">
                <h3>{l.title}</h3>
                <p className="org">{l.org}</p>
                <p className="muted">{l.detail}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section id="contact" title="Let’s work together">
          <p className="lead">Open to software engineering roles and project collaborations. The quickest way to reach me is email.</p>
          <div className="contact">
            <a className="card" href={`mailto:${profile.email}`}><span>Email</span>{profile.email}</a>
            <a className="card" href={profile.linkedin} target="_blank" rel="noreferrer"><span>LinkedIn</span>in/sehrish322</a>
            <a className="card" href={profile.github} target="_blank" rel="noreferrer"><span>GitHub</span>SehrishAzmat</a>
          </div>
        </Section>
      </main>
      <footer>
        <p>&copy; {new Date().getFullYear()} Sehrish Azmat</p>
        <p>
          Portfolio v2 · <a href={`${base}v1/index.html`}>see v1 (2025)</a>
        </p>
      </footer>
    </>
  )
}
