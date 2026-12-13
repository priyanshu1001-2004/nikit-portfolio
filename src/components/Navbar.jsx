import { useEffect, useState } from 'react'
import { navigationData } from '../data/navigation'
import '../styles/Navbar.css'

function Navbar({ theme, onToggleTheme, isIntroFinished, isProjectPage = false }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('hero')

  useEffect(() => {
    const sections = navigationData.links.map((item) => document.getElementById(item.id)).filter(Boolean)

    if (isProjectPage || !sections.length) return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]

        if (visible) setActiveSection(visible.target.id)
      },
      { rootMargin: '-20% 0px -55%', threshold: [0, 0.05, 0.25, 0.5] },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [isProjectPage])

  // While the menu is open: lock scrolling, and close on Escape or a desktop-width screen.
  useEffect(() => {
    if (!isMenuOpen) return undefined

    const desktop = window.matchMedia('(min-width: 80rem)')
    const close = () => setIsMenuOpen(false)
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') close()
    }
    const previous = document.body.style.overflow

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', closeOnEscape)
    desktop.addEventListener('change', close)

    return () => {
      document.body.style.overflow = previous
      window.removeEventListener('keydown', closeOnEscape)
      desktop.removeEventListener('change', close)
    }
  }, [isMenuOpen])

  const closeMenu = () => setIsMenuOpen(false)
  const current = (id) => (activeSection === id ? 'location' : undefined)

  return (
    <header className={`navbar ${isIntroFinished ? 'navbar-entered' : 'navbar-pending'}`}>
      <div className="navbar-inner">
        <div className="navbar-identity">
          <a
            href={isProjectPage ? '#work' : '#hero'}
            onClick={closeMenu}
            className="navbar-brand"
            aria-label={isProjectPage ? 'Back to selected work' : 'Nikit Mathur, back to the top'}
          >
            {navigationData.brand}
          </a>
          {navigationData.previewLabel && (
            <span className="navbar-badge" title={navigationData.previewLabel}>
              Preview
            </span>
          )}
        </div>

        <div className="navbar-tools">
          {isProjectPage ? (
            <a href="#work" className="navbar-link">
              Back to work
            </a>
          ) : (
            <nav className="navbar-desktop" aria-label="Primary navigation">
              <ul>
                {navigationData.links.map((item) => (
                  <li key={item.label}>
                    <a href={item.href} aria-current={current(item.id)} className="navbar-link">
                      <span className="navbar-roll">
                        <span data-text={item.label}>{item.label}</span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          )}
          <ThemeToggle theme={theme} onToggleTheme={onToggleTheme} />
          {!isProjectPage && (
            <button
              type="button"
              className="navbar-button navbar-menu-button"
              aria-expanded={isMenuOpen}
              aria-controls="mobile-navigation"
              aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              onClick={() => setIsMenuOpen((open) => !open)}
            >
              <span className="menu-lines" aria-hidden="true">
                <span />
                <span />
              </span>
            </button>
          )}
        </div>
      </div>

      {!isProjectPage && (
        <nav
          id="mobile-navigation"
          className={isMenuOpen ? 'navbar-panel navbar-panel-open' : 'navbar-panel'}
          aria-label="Mobile navigation"
        >
          <ul>
            {navigationData.links.map((item, index) => (
              <li key={item.label} style={{ '--i': index }}>
                <a href={item.href} onClick={closeMenu} aria-current={current(item.id)}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}

function ThemeToggle({ theme, onToggleTheme }) {
  const isLight = theme === 'light'

  return (
    <button
      type="button"
      className="navbar-button"
      aria-label={isLight ? 'Switch to dark theme' : 'Switch to light theme'}
      onClick={onToggleTheme}
    >
      <span className="theme-icon theme-icon-sun" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="3.5" stroke="currentColor" strokeWidth="1.5" />
          <path d="M12 2.5v3M12 18.5v3M21.5 12h-3M5.5 12h-3M18.7 5.3l-2.1 2.1M7.4 16.6l-2.1 2.1M18.7 18.7l-2.1-2.1M7.4 7.4 5.3 5.3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </span>
      <span className="theme-icon theme-icon-moon" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none">
          <path d="M19 15.2A8 8 0 0 1 8.8 5a8 8 0 1 0 10.2 10.2Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      </span>
    </button>
  )
}

export default Navbar