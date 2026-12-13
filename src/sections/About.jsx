import { useEffect, useState } from 'react'
import HalftoneReveal from '../components/HalftoneReveal'
import { aboutData } from '../data/about'
import '../styles/About.css'

// The canvas cannot read CSS variables, so pass it the theme's real colors.
function readTheme() {
  const styles = getComputedStyle(document.documentElement)
  const read = (name) => styles.getPropertyValue(name).trim()
  return { paperColor: read('--color-background'), inkColor: read('--color-text-primary') }
}

function useThemeColors() {
  const [colors, setColors] = useState(readTheme)

  useEffect(() => {
    const observer = new MutationObserver(() => setColors(readTheme()))
    observer.observe(document.documentElement, { attributeFilter: ['data-theme'] })
    return () => observer.disconnect()
  }, [])

  return colors
}

function SocialLink({ link }) {
  const name = link.label.replace(/ sample destination$/, '')

  if (!link.href) {
    return <span className="about-link" aria-disabled="true">{name}</span>
  }

  return (
    <a className="about-link" href={link.href} aria-label={link.label} target="_blank" rel="noreferrer">
      {name} <span aria-hidden="true">↗</span>
    </a>
  )
}

function About() {
  const colors = useThemeColors()
  const words = [
    ...aboutData.headingPrefix.split(' ').map((text) => ({ text })),
    { text: aboutData.headingEmphasis, emphasis: true },
    ...aboutData.headingSuffix.split(' ').map((text) => ({ text })),
  ]

  return (
    <section id="about" className="about" aria-labelledby="about-heading">
      <div className="about-intro">
        {aboutData.image && (
          <figure className="about-portrait">
            <img src={aboutData.image} alt={aboutData.imageAlt} crossOrigin="anonymous" loading="lazy" />
            <div className="about-halftone" aria-hidden="true">
              <HalftoneReveal src={aboutData.image} {...colors} fit="contain" cellSize={6} revealRadius={140} />
            </div>
          </figure>
        )}

        <div>
          <p className="about-greeting">
            <span>{aboutData.greetingName}</span>
            <span className="about-muted">{aboutData.greetingRole}</span>
          </p>

          <h2 id="about-heading" className="about-heading">
            {words.map(({ text, emphasis }, index) => (
              <span key={`${text}-${index}`}>
                <span className={emphasis ? 'about-word about-emphasis' : 'about-word'} style={{ '--i': index }}>
                  {text}
                </span>{' '}
              </span>
            ))}
          </h2>

          <p className="about-muted about-text">{aboutData.introduction}</p>

          <div className="about-actions">
            <a className="about-button" href={aboutData.contactAction.href}>
              {aboutData.contactAction.label}
            </a>
            <ul className="about-socials" aria-label="Social profiles">
              {aboutData.socialLinks.map((link) => (
                <li key={link.label}>
                  <SocialLink link={link} />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="about-experience">
        <p className="about-muted">{aboutData.socialProofLabel}</p>
        <ul>
          {aboutData.socialProof.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
      </div>

      <div className="about-approach">
        <div>
          <h3 className="about-question">
            {aboutData.approachHeading} <em>different?</em>
          </h3>
          <p className="about-muted about-text">{aboutData.approach}</p>
          <a className="about-link about-cta" href={aboutData.cta.href}>
            {aboutData.cta.label} <span aria-hidden="true">→</span>
          </a>
        </div>

        <ul className="about-areas" aria-label="Areas of work">
          {aboutData.areas.map((area, index) => (
            <li key={area} style={{ '--i': index }}>{area}</li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default About