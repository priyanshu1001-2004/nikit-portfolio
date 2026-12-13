import { useEffect, useRef, useState } from 'react'
import FlexCarousel from '../components/FlexCarousel'
import HeroField from '../components/HeroField'
import { heroData } from '../data/hero'
import '../styles/Hero.css'

function supportsWebgl2() {
  if (typeof window === 'undefined') return false

  try {
    const gl = document.createElement('canvas').getContext('webgl2')
    gl?.getExtension('WEBGL_lose_context')?.loseContext()
    return Boolean(gl)
  } catch {
    return false
  }
}

// Writes pointer position to CSS variables; CSS handles the motion.
function usePointerDepth(sectionRef, magnetRef) {
  useEffect(() => {
    const section = sectionRef.current
    const magnet = magnetRef.current
    const query = window.matchMedia(
      '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)',
    )
    let frame = 0
    let point = null

    const reset = () => {
      cancelAnimationFrame(frame)
      frame = 0
      for (const name of ['--hero-x', '--hero-y']) section.style.removeProperty(name)
      for (const name of ['--magnet-x', '--magnet-y']) magnet.style.removeProperty(name)
    }

    const update = () => {
      frame = 0
      const area = section.getBoundingClientRect()
      section.style.setProperty('--hero-x', ((point.x - area.left) / area.width - 0.5).toFixed(3))
      section.style.setProperty('--hero-y', ((point.y - area.top) / area.height - 0.5).toFixed(3))

      const box = magnet.getBoundingClientRect()
      const dx = point.x - (box.left + box.width / 2)
      const dy = point.y - (box.top + box.height / 2)
      const near = Math.abs(dx) < box.width / 2 + 24 && Math.abs(dy) < box.height / 2 + 24
      magnet.style.setProperty('--magnet-x', `${near ? dx * 0.12 : 0}px`)
      magnet.style.setProperty('--magnet-y', `${near ? dy * 0.2 : 0}px`)
    }

    const move = (event) => {
      if (!query.matches) return
      point = { x: event.clientX, y: event.clientY }
      frame ||= requestAnimationFrame(update)
    }

    section.addEventListener('pointermove', move)
    section.addEventListener('pointerleave', reset)
    query.addEventListener('change', reset)

    return () => {
      reset()
      section.removeEventListener('pointermove', move)
      section.removeEventListener('pointerleave', reset)
      query.removeEventListener('change', reset)
    }
  }, [sectionRef, magnetRef])
}

function Hero({ isIntroFinished }) {
  const [webglSupported] = useState(supportsWebgl2)
  const sectionRef = useRef(null)
  const magnetRef = useRef(null)
  usePointerDepth(sectionRef, magnetRef)

  const { carousel, primaryAction, secondaryAction } = heroData
  const [cover] = carousel

  return (
    <section ref={sectionRef} id="hero" className={isIntroFinished ? 'hero hero-ready' : 'hero'}>
      <div className="hero-light" aria-hidden="true" />
      <HeroField />

      <div className="hero-layout">
        <div className="hero-meta">
          <p>{heroData.edition}</p>
          {heroData.availability && <p>{heroData.availability}</p>}
        </div>

        <div className="hero-main">
          <div className="hero-copy">
            <p className="hero-enter hero-role">{heroData.role}</p>
            <h1 className="hero-title" aria-label={heroData.name}>
              {heroData.name.split(' ').map((word, index) => (
                <span className="hero-line" style={{ '--line': index }} key={`${word}-${index}`} aria-hidden="true">
                  <span className="hero-word">{word}</span>
                </span>
              ))}
            </h1>
            <p className="hero-enter hero-intro">{heroData.introduction}</p>
          </div>

          <div id="visual" className="hero-stage">
            <div className="hero-window">
              {webglSupported ? (
                <FlexCarousel
                  items={carousel}
                  preset="ribbon"
                  intro="none"
                  cardHeight={0.58}
                  gap={10}
                  radius={8}
                  fit="portrait"
                  tilt={0}
                  bend={0.18}
                  reach={0.3}
                  liquid={0}
                  followCursor={false}
                  squeeze={0.15}
                  focusOnClick
                  autoplay={false}
                  captions
                  captureWheel={false}
                />
              ) : (
                cover && (
                  <figure className="hero-fallback">
                    <img src={cover.src} alt={cover.alt} />
                    <figcaption>{cover.title}</figcaption>
                  </figure>
                )
              )}
            </div>
          </div>
        </div>

        <div className="hero-foot">
          <p className="hero-enter hero-line-text">{heroData.supportingLine}</p>
          <div className="hero-actions">
            <a ref={magnetRef} href={primaryAction.href} className="hero-primary">
              <span>{primaryAction.label}</span>
              <span className="hero-arrow" aria-hidden="true">↓</span>
            </a>
            <a href={secondaryAction.href} className="hero-secondary">
              {secondaryAction.label}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero