import { useEffect, useState } from 'react'
import '../styles/IntroLoader.css'

function IntroLoader({ onFinished }) {
  const [isVisible, setIsVisible] = useState(true)
  const [isExiting, setIsExiting] = useState(false)

  useEffect(() => {
    if (!isVisible) return undefined

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const exitDelay = reducedMotion ? 250 : 1500
    const removeDelay = reducedMotion ? 300 : 2100

    const exitTimer = window.setTimeout(() => setIsExiting(true), exitDelay)
    const removeTimer = window.setTimeout(() => {
      setIsVisible(false)
      onFinished()
    }, removeDelay)

    return () => {
      window.clearTimeout(exitTimer)
      window.clearTimeout(removeTimer)
    }
  }, [isVisible, onFinished])

  if (!isVisible) return null

  return (
    <div
      className={`intro-loader fixed inset-0 z-50 grid min-h-svh place-items-center bg-[var(--color-background)] px-5 ${
        isExiting ? 'intro-loader-exiting' : ''
      }`}
      role="status"
      aria-label="Loading Nikit Mathur portfolio"
      aria-live="polite"
    >
      <div className="grain-texture absolute inset-0 opacity-35" aria-hidden="true" />
      <p className="relative flex flex-wrap justify-center font-[family-name:var(--font-serif)] text-[clamp(2.25rem,8vw,7rem)] leading-[var(--line-height-none)] tracking-[var(--tracking-tight)] text-[var(--color-text-primary)]">
        {'NIKIT MATHUR'.split('').map((character, index) => (
          <span
            className="intro-character inline-block"
            style={{ '--character-index': index }}
            key={`${character}-${index}`}
          >
            {character === ' ' ? '\u00a0' : character}
          </span>
        ))}
      </p>
    </div>
  )
}

export default IntroLoader
