import ScrollReveal from '../components/ScrollReveal'
import { accountData } from '../data/resume'
import '../styles/PaidAdvertising.css'

function PaidAdvertising() {
  return (
    <section id="advertising" className="paid-advertising" aria-labelledby="advertising-heading">
      <ScrollReveal>
        <header>
          <p className="paid-advertising-eyebrow">Paid advertising</p>
          <h2 id="advertising-heading">Platform experience, confirmed by the brief.</h2>
        </header>
      </ScrollReveal>

      <div className="paid-advertising-table" role="table" aria-label="Paid advertising platform experience">
        <div className="paid-advertising-row paid-advertising-head" role="row">
          <span role="columnheader">Brand</span>
          <span role="columnheader">Meta Ads</span>
          <span role="columnheader">Google Ads</span>
        </div>
        {accountData.paidAdvertising.map((item, index) => (
          <div className="paid-advertising-row" role="row" key={item.brand} style={{ '--i': index }}>
            <strong role="cell">{item.brand}</strong>
            <span role="cell">{item.meta}</span>
            <span role="cell">{item.google}</span>
          </div>
        ))}
      </div>

      <p className="paid-advertising-note">
        Platforms confirmed: Meta Ads Manager and Google Ads. Budgets, lead volumes, conversion
        rates and campaign revenue are not represented because the brief provides no verified figures.
      </p>
    </section>
  )
}

export default PaidAdvertising
