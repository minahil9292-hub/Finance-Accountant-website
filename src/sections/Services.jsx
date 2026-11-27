import ServiceCard from '../components/ServiceCard'
import { TiltCard } from '../components/animations'
import { services } from '../data'
import '../components/hero/services.css'

export default function Services() {
  return (
    <section id="services" className="services-section">
      <div className="section-container">
        <div className="services-header">
          <span className="services-label">What We Do</span>
          <h2 className="services-title">Our Services</h2>
          <p className="services-subtitle">
            Comprehensive financial solutions tailored to support your business at every stage of growth.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service, i) => (
            <TiltCard key={i}>
              <ServiceCard service={service} />
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  )
}