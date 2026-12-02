import { useEffect, useState } from 'react'
import ArrowIcon from './ArrowIcon.jsx'

const navigation = [
  { path: '/', label: 'Home' },
  { path: '/about/', label: 'About' },
  { path: '/work/', label: 'Work' },
  { path: '/blog/', label: 'Blog' },
  { path: '/contact/', label: 'Contact' },
]

function getCurrentPath() {
  const path = window.location.pathname.replace(/\/+$/, '')
  return path ? `${path}/` : '/'
}

export default function Header({ siteName }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const currentPath = getCurrentPath()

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
      <a className="brand" href="/" onClick={closeMenu} aria-label={`${siteName} home`}>
        <span className="brand-mark">&lt;/&gt;</span>
        <span>{siteName}</span>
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
        {navigation.map(({ path, label }) => (
          <a
            className={currentPath === path ? 'is-active' : undefined}
            href={path}
            key={path}
            aria-current={currentPath === path ? 'page' : undefined}
            onClick={closeMenu}
          >
            {label}
          </a>
        ))}
        <a className="nav-cta" href="/contact/#contact" onClick={closeMenu}>
          Hire me <ArrowIcon diagonal />
        </a>
      </nav>
    </header>
  )
}
