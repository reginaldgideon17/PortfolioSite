import { useEffect, useState } from 'react'
import ArrowIcon from './ArrowIcon.jsx'

const navigation = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'services', label: 'Services' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
]

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState(
    () => window.location.hash.slice(1) || 'home',
  )

  useEffect(() => {
    const sections = navigation
      .map(({ id }) => document.getElementById(id))
      .filter(Boolean)

    let animationFrame = 0

    function updateActiveSection() {
      cancelAnimationFrame(animationFrame)
      animationFrame = requestAnimationFrame(() => {
        const currentSection = sections
          .filter((section) => section.getBoundingClientRect().top <= window.innerHeight * 0.38)
          .pop()

        setActiveSection(currentSection?.id ?? 'home')
      })
    }

    window.addEventListener('scroll', updateActiveSection, { passive: true })
    window.addEventListener('resize', updateActiveSection)
    updateActiveSection()

    return () => {
      cancelAnimationFrame(animationFrame)
      window.removeEventListener('scroll', updateActiveSection)
      window.removeEventListener('resize', updateActiveSection)
    }
  }, [])

  useEffect(() => {
    if (!menuOpen) {
      return undefined
    }

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setMenuOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [menuOpen])

  function closeMenu() {
    setMenuOpen(false)
  }

  return (
    <header className="site-header">
      <a className="brand" href="#home" onClick={closeMenu} aria-label="CodeWithGhost home">
        <span className="brand-mark">&lt;/&gt;</span>
        <span>CodeWithGhost</span>
      </a>
      <button
        className="menu-toggle"
        type="button"
        aria-expanded={menuOpen}
        aria-controls="primary-navigation"
        aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span />
        <span />
      </button>
      <nav
        className={menuOpen ? 'main-nav is-open' : 'main-nav'}
        id="primary-navigation"
        aria-label="Main navigation"
      >
        {navigation.map(({ id, label }) => (
          <a
            className={activeSection === id ? 'is-active' : undefined}
            href={`#${id}`}
            key={id}
            aria-current={activeSection === id ? 'location' : undefined}
            onClick={closeMenu}
          >
            {label}
          </a>
        ))}
        <a className="nav-cta" href="#contact" onClick={closeMenu}>
          Hire me <ArrowIcon diagonal />
        </a>
      </nav>
    </header>
  )
}
