import { Award, Target, DollarSign, Headphones } from 'lucide-react'
import { whyChooseUs } from '../data'
import '../components/hero/packages.css'

const iconMap = {
  Award,
  Target,
  DollarSign,
  Headphones,
}

export default function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="why-choose-us-section">
      <div className="section-container">
        <div className="packages-header">
          <span className="packages-label">Why Tadbeer</span>
          <h2 className="packages-title">Why Choose Us</h2>
          <p className="packages-subtitle">
            We are committed to delivering exceptional financial services that drive real results for your business.
          </p>
        </div>

        <div className="why-choose-grid">
          {whyChooseUs.map((item, i) => {
            const Icon = iconMap[item.icon]
            return (
              <article key={i} className="why-choose-card">
                <div className="why-choose__icon" aria-hidden="true">
                  <Icon width="32" height="32" stroke="#0A2342" strokeWidth="2" />
                </div>
                <h3 className="why-choose__title">{item.title}</h3>
                <p className="why-choose__desc">{item.description}</p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}