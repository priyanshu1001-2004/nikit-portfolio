import { projectData, projectsSectionData } from '../data/projects'
import '../styles/Work.css'

function Work() {
  return (
    <section id="work" className="work" aria-labelledby="work-heading">
      <header className="work-header">
        <h2 id="work-heading">{projectsSectionData.label}</h2>
        <p>{projectsSectionData.instruction}</p>
      </header>

      <ul className="work-list">
        {projectData.map((project) => (
          <li key={project.slug}>
            <a className="work-row" href={`#work/${project.slug}`}>
              <span className="work-name">{project.name}</span>
              <span className="work-meta">
                <span>{project.category}</span>
                <span>{project.year}</span>
              </span>
              <span className="work-deck" aria-hidden="true">
                {(project.images ?? []).slice(0, 3).map((image, index) => (
                  <img key={image.src} src={image.src} alt="" loading="lazy" style={{ '--i': index }} />
                ))}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default Work