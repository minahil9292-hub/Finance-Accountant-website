import { packages } from '../data'
import '../components/hero/packages.css'

export default function Packages() {
  return (
    <section id="packages" className="packages-section">
      <div className="section-container">
        <div className="packages-header">
          <span className="packages-label">Pricing</span>
          <h2 className="packages-title">Service Packages</h2>
          <p className="packages-subtitle">
            Choose the package that fits your business needs. All plans include our commitment to excellence.
          </p>
        </div>

        <div className="packages-grid">
          {packages.map((pkg, i) => (
            <article
              key={i}
              className={`package-card ${
                pkg.highlighted ? 'package-card--featured' : 'package-card--normal'
              }`}
            >
              {pkg.highlighted && (
                <span className="package-badge">Most Popular</span>
              )}
              <h3 className="package-card__title">{pkg.name}</h3>
              <p className="package-card__desc">{pkg.description}</p>
              <div className="package-card__price-row">
                <span className="package-card__price">{pkg.price}</span>
                {pkg.period && <span className="package-card__period">{pkg.period}</span>}
              </div>
              <ul className="package-features">
                {pkg.features.map((feature, j) => (
                  <li key={j}>
                    <span className="package-features__icon" aria-hidden="true">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                        <path d="M5 13l4 4L19 7" stroke="#5DB82E" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                    <span className="package-features__text">{feature}</span>
                  </li>
                ))}
              </ul>
              <button
                className={`package-card__btn ${
                  pkg.highlighted ? 'package-card__btn--featured' : 'package-card__btn--normal'
                }`}
                onClick={() => {
                  const el = document.querySelector('#contact')
                  if (el) el.scrollIntoView({ behavior: 'smooth' })
                }}
              >
                {pkg.cta}
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}