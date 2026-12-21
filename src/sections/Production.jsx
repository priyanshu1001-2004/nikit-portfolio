import ScrollReveal from '../components/ScrollReveal'
import { productionData } from '../data/resume'
import '../styles/Production.css'

function Production() {
  return (
    <section id="production" className="production" aria-labelledby="production-heading">
      <ScrollReveal>
        <header>
          <p className="production-eyebrow">{productionData.eyebrow}</p>
          <h2 id="production-heading">{productionData.heading}</h2>
        </header>
      </ScrollReveal>

      <div className="production-layout">
        <ol className="production-shoots">
          {productionData.shoots.map((shoot) => (
            <li key={shoot.brand}>
              <span>{shoot.number}</span>
              <div>
                <h3>{shoot.brand}</h3>
                <p>{shoot.scope}</p>
              </div>
            </li>
          ))}
        </ol>

        <article className="production-documentary">
          <p>Documentary</p>
          <h3>{productionData.documentary.title}</h3>
          <p>{productionData.documentary.location}</p>
          <p>{productionData.documentary.scope}</p>
          <a href={productionData.documentary.href} target="_blank" rel="noreferrer">
            Official website <span aria-hidden="true">↗</span>
          </a>
        </article>
      </div>

      <ul className="production-additional" aria-label="Additional production scope">
        {productionData.additional.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  )
}

export default Production
