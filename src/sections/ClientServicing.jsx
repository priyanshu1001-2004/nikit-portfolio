import ScrollReveal from '../components/ScrollReveal'
import { clientServiceData, publicationData } from '../data/resume'
import '../styles/ClientServicing.css'

function ClientServicing() {
  return (
    <section id="client" className="client-servicing" aria-labelledby="client-heading">
      <ScrollReveal>
        <header>
          <p className="client-servicing-eyebrow">{clientServiceData.eyebrow}</p>
          <h2 id="client-heading">{clientServiceData.heading}</h2>
        </header>
      </ScrollReveal>

      <ol className="client-servicing-grid">
        {clientServiceData.items.map((item) => (
          <li key={item.number}>
            <span>{item.number}</span>
            <h3>{item.title}</h3>
            <p>{item.detail}</p>
          </li>
        ))}
      </ol>

      <aside className="publication-notes" aria-labelledby="publication-heading">
        <p>{publicationData.eyebrow}</p>
        <h2 id="publication-heading">{publicationData.heading}</h2>
        <ul>
          {publicationData.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </aside>
    </section>
  )
}

export default ClientServicing
