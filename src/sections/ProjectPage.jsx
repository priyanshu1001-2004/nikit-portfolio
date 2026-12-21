import { projectData, projectsSectionData } from '../data/projects'
import '../styles/ProjectPage.css'

function ProjectPage({ project }) {
  const projectIndex = projectData.findIndex((item) => item.slug === project.slug)
  const nextProject = projectData[(projectIndex + 1) % projectData.length]
  const [heroImage, ...galleryImages] = project.images ?? []
  const meta = [
    ['Category', project.category],
    ['Client', project.client],
    ['Year', project.year],
    ['Location', project.location],
  ]

  return (
    // The key replays the entrance when moving to the next project.
    <article className="project-page" key={project.slug}>
      <header className="project-header">
        <h1>{project.name}</h1>
        <dl>
          {meta.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </header>

      {heroImage && (
        <figure className="project-hero">
          <img src={heroImage.src} alt={heroImage.alt} />
        </figure>
      )}

      <div className="project-overview">
        <h2>{projectsSectionData.overviewLabel}</h2>
        <div>
          <p>{project.summary}</p>
          <p className="project-role">{project.role}</p>
        </div>
      </div>

      {galleryImages.length > 0 && (
        <section aria-label={projectsSectionData.galleryLabel}>
          <div className="project-gallery">
            {galleryImages.map((image) => (
              <figure key={image.src}>
                <img src={image.src} alt={image.alt} loading="lazy" />
              </figure>
            ))}
          </div>
        </section>
      )}

      {project.links?.length > 0 && (
        <section className="project-links" aria-label="Work samples">
          <h2>Work samples</h2>
          <ul>
            {project.links.map((link) => (
              <li key={link.href}>
                <a href={link.href} target="_blank" rel="noreferrer">
                  {link.label} <span aria-hidden="true">↗</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}

      <a className="project-next" href={`#work/${nextProject.slug}`}>
        <span>{projectsSectionData.nextLabel}</span>
        <strong>
          {nextProject.name} <span aria-hidden="true">→</span>
        </strong>
      </a>
    </article>
  )
}

export default ProjectPage