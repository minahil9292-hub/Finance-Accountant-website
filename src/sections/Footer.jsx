import { Link } from 'react-router-dom'
import { Mail, Phone, MapPin, Clock } from 'lucide-react'
import { services } from '../data'
import '../components/hero/footer.css'

// Single source of truth for contact details — edit these placeholders once.
const CONTACT = {
  phone: '+92 3XX XXXXXXX',
  whatsapp: '923XXXXXXXXX',
  email: 'info@tadbeer.com',
  address: 'Office address, City, Pakistan',
  hours: 'Mon - Sat: 9:00 AM - 6:00 PM',
}

const companyLinks = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Contact', href: '/contact' },
]

export default function Footer() {
  return (
    <footer className="footer">
      <div className="section-container py-16">
        <div className="footer__grid">
          {/* Brand column */}
          <div className="footer__col footer__brand">
            <Link to="/" className="flex items-center">
              <img
                src="/assets/logo.png"
                alt="Tadbeer Business Consultant"
                className="footer__logo"
                loading="eager"
              />
            </Link>
            <p className="footer__desc">
              Tadbeer Business Consultant provides trusted accounting, tax, financial advisory, and business consulting
              solutions designed to help individuals and businesses make confident financial decisions.
            </p>
            <div className="footer__socials" aria-label="Social media">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M14 19h-3v-6H9v-3h2V7a3 3 0 0 1 3 3v3h2l1 3h-3v6Z" />
                </svg>
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M4.98 3.5A2.5 2.5 0 1 1 0 3.5a2.5 2.5 0 0 1 4.98 0ZM.5 8h4v12h-4V8ZM8 8h3.8v1.65h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V20h-4v-5.4c0-1.29-.02-2.95-1.8-2.95-1.8 0-2.08 1.4-2.08 2.85V20H8V8Z" />
                </svg>
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7Zm5 3.5a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7Zm0 1.5a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm5.5-1a1 1 0 1 1 0 2 1 1 0 0 1 0-2Z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Company column */}
          <div className="footer__col">
            <h4>COMPANY</h4>
            <ul>
              {companyLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href}>{l.label}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services column — matches the real Services section */}
          <div className="footer__col">
            <h4>SERVICES</h4>
            <ul>
              {services.map((s) => (
                <li key={s.title}>
                  <a href="#services">{s.title}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact column */}
          <div className="footer__col footer__contact">
            <h4>CONTACT</h4>
            <ul>
              <li>
                <Phone size={18} aria-hidden="true" />
                <span className="footer__contact-text">
                  <a href={`tel:${CONTACT.whatsapp}`}>{CONTACT.phone}</a>
                </span>
              </li>
              <li>
                <Mail size={18} aria-hidden="true" />
                <span className="footer__contact-text">
                  <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
                </span>
              </li>
              <li>
                <MapPin size={18} aria-hidden="true" />
                <span className="footer__contact-text">{CONTACT.address}</span>
              </li>
              <li>
                <Clock size={18} aria-hidden="true" />
                <span className="footer__contact-text">{CONTACT.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="footer__bottom">
          <p>&copy; {new Date().getFullYear()} Tadbeer Business Consultant. All rights reserved.</p>
          <div>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  )
}