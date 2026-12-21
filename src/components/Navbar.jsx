import { useEffect, useRef, useState } from 'react'
import { navigationData } from '../data/navigation'
import '../styles/Navbar.css'

function Navbar({ theme, onToggleTheme, isIntroFinished, isProjectPage = false }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('hero')
  const menuButtonRef = useRef(null)
  const menuPanelRef = useRef(null)

  useEffect(() => {
    const sections = navigationData.links.map((item) => document.getElementById(item.id)).filter(Boolean)

    if (isProjectPage || !sections.length) return undefined

    let frame = 0
    let settleTimer = 0
    const updateActiveSection = () => {
      frame = 0
      const readingLine = window.innerHeight * 0.35
      const current = sections.find((section) => {
        const bounds = section.getBoundingClientRect()
        return bounds.top <= readingLine && bounds.bottom > readingLine
      })

      if (current) setActiveSection(current.id)
    }
    const scheduleUpdate = () => {
      if (!frame) frame = requestAnimationFrame(updateActiveSection)
      window.clearTimeout(settleTimer)
      settleTimer = window.setTimeout(updateActiveSection, 120)
    }

    updateActiveSection()
    window.addEventListener('scroll', scheduleUpdate, { passive: true })
    window.addEventListener('scrollend', updateActiveSection, { passive: true })
    window.addEventListener('resize', scheduleUpdate, { passive: true })

    return () => {
      cancelAnimationFrame(frame)
      window.clearTimeout(settleTimer)
      window.removeEventListener('scroll', scheduleUpdate)
      window.removeEventListener('scrollend', updateActiveSection)
      window.removeEventListener('resize', scheduleUpdate)
    }
  }, [isProjectPage])

  // While the menu is open: lock scrolling, and close on Escape or a desktop-width screen.
  useEffect(() => {
    if (!isMenuOpen) return undefined

    const desktop = window.matchMedia('(min-width: 80rem)')
    const menuButton = menuButtonRef.current
    const menuPanel = menuPanelRef.current
    const focusTimer = window.setTimeout(() => {
      if (document.activeElement === menuButton) {
        menuPanel?.querySelector('a[href]')?.focus()
      }
    }, 300)
    const closeOnDesktop = () => {
      setIsMenuOpen(false)
      requestAnimationFrame(() => document.querySelector('.navbar-desktop a')?.focus())
    }
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false)
        menuButton?.focus()
        return
      }

      if (event.key !== 'Tab') return
      const links = menuPanel?.querySelectorAll('a[href]')
      if (!links?.length) return

      const first = links[0]
      const last = links[links.length - 1]
      const focusIsInPanel = menuPanel?.contains(document.activeElement)

      if (!focusIsInPanel || (event.shiftKey && document.activeElement === first)) {
        event.preventDefault()
        const destination = event.shiftKey ? last : first
        destination.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }
    const previous = document.body.style.overflow

    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', handleKeyDown)
    desktop.addEventListener('change', closeOnDesktop)

    return () => {
      window.clearTimeout(focusTimer)
      document.body.style.overflow = previous
      document.removeEventListener('keydown', handleKeyDown)
      desktop.removeEventListener('change', closeOnDesktop)
      if (menuPanel?.contains(document.activeElement)) {
        menuButton?.focus()
      }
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
              ref={menuButtonRef}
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
        <div
          id="mobile-navigation"
          ref={menuPanelRef}
          className={isMenuOpen ? 'navbar-panel navbar-panel-open' : 'navbar-panel'}
          role="dialog"
          aria-modal={isMenuOpen}
          aria-label="Mobile navigation"
        >
          <nav aria-label="Mobile navigation links">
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
        </div>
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