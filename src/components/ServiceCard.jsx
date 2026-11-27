import { ArrowRight, BookOpen, FileText, TrendingUp, Briefcase, BarChart3, Users } from 'lucide-react'
import '../components/hero/services.css'

const iconMap = {
  BookOpen,
  FileText,
  TrendingUp,
  Briefcase,
  BarChart3,
  Users,
}

export default function ServiceCard({ service }) {
  const Icon = iconMap[service.icon] || BookOpen

  return (
    <article className="service-card">
      <div className="service-card__icon" aria-hidden="true">
        <Icon width="28" height="28" stroke="#0A2342" strokeWidth="2" />
      </div>
      <h3 className="service-card__title">{service.title}</h3>
      <p className="service-card__desc">{service.description}</p>
      <a href="#contact" className="service-card__link">
        Learn More <ArrowRight size={16} />
      </a>
    </article>
  )
}