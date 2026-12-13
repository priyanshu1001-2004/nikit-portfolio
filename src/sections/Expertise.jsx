import ScrollReveal from '../components/ScrollReveal'
import { expertiseData } from '../data/resume'
import '../styles/Expertise.css'

// Moves the group's spotlight without re-rendering.
function follow(event) {
  const box = event.currentTarget.getBoundingClientRect()
  event.currentTarget.style.setProperty('--px', `${event.clientX - box.left}px`)
  event.currentTarget.style.setProperty('--py', `${event.clientY - box.top}px`)
}

function Expertise() {
  return (
    <section id="expertise" className="expertise" aria-labelledby="expertise-heading">
      <ScrollReveal>
        <header>
          <p className="expertise-eyebrow">{expertiseData.eyebrow}</p>
          <h2 id="expertise-heading" className="expertise-heading">
            {expertiseData.heading}
          </h2>
        </header>
      </ScrollReveal>

      <div className="expertise-layout">
        <div>
          {expertiseData.skillGroups.map((group, index) => (
            <ScrollReveal delay={index} key={group.label}>
              <div className="expertise-group" onPointerMove={follow}>
                <h3 className="expertise-label">{group.label}</h3>
                <ul className="expertise-skills">
                  {group.items.map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <div>
          <h3 className="expertise-label">Tools &amp; platforms</h3>
          <ul className="expertise-tools">
            {expertiseData.tools.map((tool) => (
              <li key={tool}>
                <span>{tool}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

export default Expertise