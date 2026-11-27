import { TrendingUp, Users, Building2, Award, Clock } from 'lucide-react'
import { STATS } from '../data/siteStats'

const stats = [
  { value: STATS.years, label: 'Years in Business', icon: Clock },
  { value: STATS.clients, label: 'Clients Served', icon: Users },
  { value: '$50M+', label: 'Assets Under Management', icon: TrendingUp },
  { value: STATS.satisfaction, label: 'Client Retention', icon: Award },
  { value: STATS.support, label: 'Support Availability', icon: Clock },
  { value: '50+', label: 'Team Experts', icon: Building2 },
]

export default function TrustSection() {
  return (
    <section className="py-16 bg-gradient-to-r from-brand-600 to-brand-800">
      <div className="section-container">
        <div className="grid grid-cols-2 lg:grid-cols-6 gap-8">
          {stats.map((stat, i) => (
            <div key={i} className="text-center text-white">
              <div className="flex justify-center mb-3">
                <stat.icon size={28} className="text-white/90" />
              </div>
              <p className="text-3xl lg:text-4xl font-extrabold mb-1">{stat.value}</p>
              <p className="text-sm text-white/80">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}