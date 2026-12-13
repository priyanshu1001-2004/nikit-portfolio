import ScrollReveal from '../components/ScrollReveal'
import { educationData } from '../data/resume'
import { settle, tilt } from '../utils/tilt'
import '../styles/Education.css'

function Education() {
  return (
    <section id="education" className="education" aria-labelledby="education-heading">
      <ScrollReveal>
        <header>
          <p className="education-eyebrow">{educationData.eyebrow}</p>
          <h2 id="education-heading" className="education-heading">
            {educationData.heading}
          </h2>
        </header>
      </ScrollReveal>

      <ul className="education-grid">
        {educationData.items.map((item) => (
          <li className="education-item" key={item.number}>
            <article className="education-body" onPointerMove={tilt} onPointerLeave={settle}>
              <span className="education-number" aria-hidden="true">{item.number}</span>
              <p className="education-type">{item.type}</p>
              <h3>{item.title}</h3>
              <p>{item.institution}</p>
              <p className="education-muted">{item.period}</p>
              <p className="education-muted education-detail">{item.detail}</p>
            </article>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default Education