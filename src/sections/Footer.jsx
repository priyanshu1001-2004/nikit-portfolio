import HeroField from '../components/HeroField'
import { contactData } from '../data/footer'
import '../styles/Footer.css'

function FooterGroup({ label, children }) {
  return (
    <div>
      <h3>{label}</h3>
      {children}
    </div>
  )
}

function Footer() {
  const { action, contact, location, social, helpfulLinks, previewNotice } = contactData

  return (
    <footer id="contact" className="footer" aria-labelledby="contact-heading">
      <HeroField />

      <div className="footer-intro">
        <h2 id="contact-heading">{contactData.heading}</h2>
        <p>{contactData.introduction}</p>
        <a className="footer-email" href={`mailto:${contact.email}`}>
          {contact.email}
        </a>
        <a className="footer-email" href={`tel:+91${contact.phone}`}>
          +91 {contact.phone}
        </a>
        <a className="footer-action" href={action.href}>
          {action.label} <span aria-hidden="true">↗</span>
        </a>
      </div>

      <div className="footer-groups">
        <FooterGroup label={location.label}>
          <p>{location.value}</p>
        </FooterGroup>

        <FooterGroup label={social.label}>
          <ul>
            {social.links.map((link) => (
              <li key={link.label}>
                <a href={link.href} target="_blank" rel="noreferrer">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </FooterGroup>

        <FooterGroup label={helpfulLinks.label}>
          <ul>
            {[...helpfulLinks.links, { label: contactData.backToTopLabel, href: '#hero' }].map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </FooterGroup>
      </div>

      {previewNotice && <p className="footer-notice">{previewNotice}</p>}

      <div className="footer-base">
        <p>© {new Date().getFullYear()} {contactData.copyright}</p>
        <p>{contactData.footerNote}</p>
      </div>
    </footer>
  )
}

export default Footer