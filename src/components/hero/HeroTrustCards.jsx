import { STATS } from '../../data/siteStats'

export default function HeroTrustCards() {
  const cards = [
    { number: STATS.clients, label: 'Clients Served' },
    { number: STATS.years, label: 'Years Experience' },
    { number: STATS.satisfaction, label: 'Client Satisfaction' },
  ]

  return (
    <div className="hero-trust">
      {cards.map((c) => (
        <div key={c.label} className="hero-trust__card">
          <div className="hero-trust__number">{c.number}</div>
          <div className="hero-trust__label">{c.label}</div>
        </div>
      ))}
    </div>
  )
}