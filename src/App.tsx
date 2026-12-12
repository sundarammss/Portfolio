import { useState } from 'react'
import {
  ArrowDown,
  ArrowUpRight,
  Plus,
  Download,
  Mail,
  Menu,

  X,
} from 'lucide-react'
import Sculpture from './Sculpture'
import { experience, projects, toolkit } from './portfolio'
import './App.css'

const resume = `${import.meta.env.BASE_URL}resume-pdf/Resume-18.pdf`
const email = 'shanmugasundaramm13@gmail.com'
const github = 'https://github.com/sundarammss'
const linkedin = 'https://www.linkedin.com/in/shanmugasundaram-m-5741012b4'
const navigation = [
  { label: 'Work', href: '#work' },
  { label: 'Toolkit', href: '#toolkit' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header" id="top">
        <nav
          className="shell navigation"
          aria-label="Primary"
          onKeyDown={(event) => {
            if (menuOpen && event.key === 'Escape') {
              closeMenu()
              event.currentTarget.querySelector('button')?.focus()
            }
          }}
        >
          <a className="brand" href="#top" onClick={closeMenu} aria-label="Portfolio home">
            <img src="/favicon.svg" width="32" height="32" alt="" />
            <span>MSS</span>
          </a>
          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
            aria-controls="nav-links"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
          <div className={`nav-links${menuOpen ? ' is-open' : ''}`} id="nav-links">
            {navigation.map(({ label, href }) => (
              <a key={href} href={href} onClick={closeMenu}>{label}</a>
            ))}
            <a className="nav-resume" href={resume} target="_blank" rel="noreferrer" onClick={closeMenu}>
              Résumé <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </nav>
      </header>

      <main id="main">
        <section className="hero shell" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="intro"><span />Hi, I’m Shanmugasundaram M</p>
            <h1 id="hero-title">Full-stack<br />Developer<span>.</span></h1>
            <p className="hero-description">
              I build web apps, real-time services, and data pipelines with React, Python, and Rust. Based in Chennai, India.
            </p>
            <div className="hero-actions">
              <a className="button primary" href="#work">View projects <ArrowDown size={18} /></a>
              <a className="button" href="#contact">Get in touch <Mail size={17} /></a>
            </div>
          </div>
          <Sculpture />
        </section>

        <section className="section shell" id="work" aria-labelledby="work-title">
          <div className="work-heading">
            <h2 id="work-title">Selected projects</h2>
            <a href={github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={17}/></a>
          </div>
          <div className="projects">
            {projects.map(project => (
              <article className={project.id} id={project.id} key={project.id}>
                <details>
                  <summary>
                    <div className="cover" aria-hidden="true">
                      {Array.from({length: 24}, (_, i) => <i key={i} style={{'--i': i} as React.CSSProperties} />)}
                    </div>
                    <h3>{project.name} <Plus size={24}/></h3>
                    <p>{project.description}</p>
                  </summary>
                  <p className="category">{project.category}</p>
                  <dl className="implementation">
                    {project.highlights.map(({ title, detail }) => (
                      <div key={title}>
                        <dt>{title}</dt>
                        <dd>{detail}</dd>
                      </div>
                    ))}
                  </dl>
                  <ul className="stack" aria-label={`${project.name} technology stack`}>
                    {project.stack.map((tool) => <li key={tool}>{tool}</li>)}
                  </ul>
                </details>
                <a className="source" href={project.repository} target="_blank" rel="noreferrer">Source code <ArrowUpRight size={16}/></a>
              </article>
            ))}
          </div>
        </section>

        <section className="toolkit-section" id="toolkit" aria-labelledby="toolkit-title">
          <div className="shell toolkit-layout">
            <div className="section-heading">
              <h2 id="toolkit-title">Toolkit</h2>
              <p>Languages, frameworks, and tools from my projects, internships, and coursework.</p>
            </div>
            <dl className="toolkit-list">
              {toolkit.map(({ name, tools }) => (
                <div key={name}><dt>{name}</dt><dd>{tools}</dd></div>
              ))}
            </dl>
          </div>
        </section>

        <section className="about-section section shell" id="about" aria-labelledby="about-title">
          <div className="about-profile">
            <h2 id="about-title">About me</h2>
            <a className="source" href={resume} download>Download résumé <Download size={16} /></a>
            <div className="education">
              <h3>B.Tech, Computer Science and Business Systems</h3>
              <p>Chennai Institute of Technology</p>
              <p className="date">2023–2027 (expected) · CGPA 8.50</p>
            </div>
            <ul className="achievements">
              <li>Qualified GATE CSE 2026.</li>
              <li>Solved 721+ LeetCode problems.</li>
              <li>Finalist at HackChrono and the CITIL SDG Hackathon.</li>
            </ul>
          </div>
          <div className="experience">
            <h2>Experience</h2>
            {experience.map(({ role, organization, dates, detail }) => (
              <article key={role}>
                <div className="experience-header"><h3>{role}</h3><p className="date">{dates}</p></div>
                <p className="organization">{organization}</p>
                <p>{detail}</p>
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer className="site-footer" id="contact">
        <div className="shell">
          <div className="contact-content">
            <div>
              <h2>Get in touch</h2>
              <a className="email-link" href={`mailto:${email}`}>{email} <ArrowUpRight size={20} aria-hidden="true" /></a>
            </div>
            <div className="contact-links">
              <a href={github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={15} aria-hidden="true" /></a>
              <a href={linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={15} aria-hidden="true" /></a>
            </div>
          </div>
          <div className="footer-bottom">
            <small>© {new Date().getFullYear()} Shanmugasundaram M</small>
            <a href="#top">Back to top <ArrowUpRight size={15} aria-hidden="true" /></a>
          </div>
        </div>
      </footer>
    </>
  )
}

export default App
