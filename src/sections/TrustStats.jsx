import { stats } from '../data'
import { StaggerContainer, StaggerItem, CountUp } from '../components/animations'

function parse(v) {
  const m = String(v).match(/^(\d+)(.*)$/)
  return m ? { target: Number(m[1]), suffix: m[2] } : null
}

export default function TrustStats() {
  return (
    <section className="section bg-grey-light">
      <div className="section-container">
        <StaggerContainer className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, i) => {
            const p = parse(stat.value)
            return (
              <StaggerItem key={i} className="bg-white rounded-card p-8 text-center shadow-card border border-grey-border">
                <div className="text-4xl sm:text-5xl font-heading font-bold text-lime mb-2">
                  {p ? <CountUp target={p.target} suffix={p.suffix} /> : stat.value}
                </div>
                <div className="text-navy font-semibold text-sm uppercase tracking-wide">
                  {stat.label}
                </div>
              </StaggerItem>
            )
          })}
        </StaggerContainer>
      </div>
    </section>
  )
}