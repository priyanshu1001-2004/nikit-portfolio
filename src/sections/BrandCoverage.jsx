import ScrollReveal from '../components/ScrollReveal'
import { accountData } from '../data/resume'
import '../styles/BrandCoverage.css'

function BrandCoverage() {
  return (
    <section id="accounts" className="brand-coverage" aria-labelledby="accounts-heading">
      <ScrollReveal>
        <header>
          <p className="brand-coverage-eyebrow">{accountData.eyebrow}</p>
          <h2 id="accounts-heading">Brands, accounts and channel responsibilities.</h2>
        </header>
      </ScrollReveal>

      <ul className="brand-coverage-grid" aria-label="Brands and accounts">
        {accountData.brands.map((brand, index) => (
          <li className="brand-coverage-card" key={brand.name} style={{ '--i': index }}>
            {brand.href ? (
              <a href={brand.href} target="_blank" rel="noreferrer">
                <span className="brand-coverage-index">{String(index + 1).padStart(2, '0')}</span>
                <strong>{brand.name}</strong>
                <small>{brand.channel}</small>
                <span aria-hidden="true">↗</span>
              </a>
            ) : (
              <article>
                <span className="brand-coverage-index">{String(index + 1).padStart(2, '0')}</span>
                <strong>{brand.name}</strong>
                <small>{brand.channel}</small>
              </article>
            )}
          </li>
        ))}
      </ul>
    </section>
  )
}

export default BrandCoverage
