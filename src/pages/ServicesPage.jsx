import { Link } from 'react-router-dom'
import { StaggerContainer, StaggerItem } from '../components/animations'
import { servicesData } from '../data/servicesData'

export default function ServicesPage() {
  return (
    <main className="py-32">
      <div className="container max-w-6xl mx-auto px-6">
        <h1 className="text-[clamp(2rem,4vw,3rem)] font-bold text-navy mb-10">Our Services</h1>
        <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {Object.values(servicesData).map((s) => (
            <StaggerItem key={s.slug}>
              <Link to={`/services/${s.slug}`} className="block p-6 rounded-2xl border border-grey-border bg-white hover:shadow-lg transition-shadow">
                <h2 className="text-lg font-semibold text-navy mb-2">{s.title}</h2>
                <p className="text-sm text-[#5B6B7F]">{s.tagline}</p>
              </Link>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </main>
  )
}