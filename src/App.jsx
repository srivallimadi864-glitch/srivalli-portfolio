import { useState, useEffect } from 'react'
import Home from './pages/Home.jsx'
import Skills from './pages/Skills.jsx'
import Projects from './pages/Projects.jsx'
import Contact from './pages/Contact.jsx'
import './index.css'

const PAGES = [
  { id: 'home', label: 'Home' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
]

export default function App() {
  const [page, setPage] = useState('home')
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [page])

  const navigate = (id) => {
    setPage(id)
    setMenuOpen(false)
  }

  return (
    <div className="app">
      <header className="nav">
        <button className="nav__brand" onClick={() => navigate('home')}>
          Srivalli Madi
        </button>

        <nav className="nav__links nav__links--desktop">
          {PAGES.map((p) => (
            <button
              key={p.id}
              className={`nav__link ${page === p.id ? 'is-active' : ''}`}
              onClick={() => navigate(p.id)}
            >
              {p.label}
            </button>
          ))}
        </nav>

        <button
          className="nav__toggle"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>

        {menuOpen && (
          <nav className="nav__links nav__links--mobile">
            {PAGES.map((p) => (
              <button
                key={p.id}
                className={`nav__link ${page === p.id ? 'is-active' : ''}`}
                onClick={() => navigate(p.id)}
              >
                {p.label}
              </button>
            ))}
          </nav>
        )}
      </header>

      <main>
        {page === 'home' && <Home onNavigate={navigate} />}
        {page === 'skills' && <Skills />}
        {page === 'projects' && <Projects />}
        {page === 'contact' && <Contact />}
      </main>
    </div>
  )
}
