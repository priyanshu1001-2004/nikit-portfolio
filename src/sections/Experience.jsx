import ScrollReveal from '../components/ScrollReveal'
import { experienceData } from '../data/resume'
import '../styles/Experience.css'

// Pointer position goes into CSS variables, so React never re-renders.
function tilt(event) {
  if (event.pointerType === 'touch') return
  const box = event.currentTarget.getBoundingClientRect()
  event.currentTarget.style.setProperty('--x', ((event.clientX - box.left) / box.width - 0.5).toFixed(3))
  event.currentTarget.style.setProperty('--y', ((event.clientY - box.top) / box.height - 0.5).toFixed(3))
}

function settle(event) {
  event.currentTarget.style.removeProperty('--x')
  event.currentTarget.style.removeProperty('--y')
}

function Experience() {
  return (
    <section id="experience" className="experience" aria-labelledby="experience-heading">
      <ScrollReveal>
        <header>
          <p className="experience-eyebrow">{experienceData.eyebrow}</p>
          <h2 id="experience-heading" className="experience-heading">
            {experienceData.heading}
          </h2>
        </header>
      </ScrollReveal>

      <ol className="experience-timeline">
        {experienceData.entries.map((entry) => (
          <li className="experience-entry" key={`${entry.company}-${entry.role}`}>
            <article className="experience-body" onPointerMove={tilt} onPointerLeave={settle}>
              <div className="experience-when">
                <p>{entry.period}</p>
                <p>{entry.location}</p>
              </div>
              <div>
                <h3 className="experience-role">{entry.role}</h3>
                <p className="experience-company">{entry.company}</p>
                <p className="experience-description">{entry.description}</p>
                <ul className="experience-focus">
                  {entry.focus.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </article>
          </li>
        ))}
      </ol>

    </section>
  )
}

export default Experience