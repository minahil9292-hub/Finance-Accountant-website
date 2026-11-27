import { useParams, Link } from 'react-router-dom'
import { StaggerContainer, StaggerItem } from '../components/animations'
import { servicesData } from '../data/servicesData'
import '../pages/about/about-banner.css'

export default function ServicePage() {
  const { slug } = useParams()
  const s = servicesData[slug]
  if (!s) return <div className="py-32 text-center text-navy">Service not found.</div>
  const words = s.title.split(' ')
  const last = words.pop()
  const head = words.join(' ')
  return (
    <main>
      <section className="about-banner" style={{ backgroundImage: `linear-gradient(to right, rgba(11,31,58,0.85), rgba(11,31,58,0.1)), url('${s.bannerImage}'), url('/images/banner_image_1.jpg')` }}>
        <div className="container about-banner__content">
          <p className="about-banner__crumb"><Link to="/">Home</Link> / <Link to="/services">Services</Link> / <strong>{s.title}</strong></p>
          <span className="about-banner__pill"><span className="about-banner__dot" /> {s.title.toUpperCase()}</span>
          <h1 className="about-banner__title">{head} <em>{last}</em></h1>
          <p className="about-banner__desc">{s.description}</p>
          <div className="about-banner__btns">
            <Link to="/contact" className="about-banner__btn about-banner__btn--solid">Book Consultation</Link>
            <Link to="/services" className="about-banner__btn about-banner__btn--outline">All Services</Link>
          </div>
        </div>
      </section>
      <section className="py-20">
        <div className="container max-w-6xl mx-auto px-6">
          <h2 className="text-2xl font-bold text-navy mb-6">What's Included</h2>
          <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {s.features.map((f) => (
              <StaggerItem key={f} className="p-6 rounded-2xl border border-grey-border bg-white">
                <p className="text-navy font-semibold">{f}</p>
              </StaggerItem>
            ))}
          </StaggerContainer>
          <h2 className="text-2xl font-bold text-navy mb-6">Our Process</h2>
          <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {s.process.map((p, i) => (
              <StaggerItem key={p} className="p-6 rounded-2xl bg-[#F8F9F5]">
                <span className="text-lime font-bold text-xl">{i + 1}</span>
                <p className="text-navy font-semibold mt-2">{p}</p>
              </StaggerItem>
            ))}
          </StaggerContainer>
          <h2 className="text-2xl font-bold text-navy mb-6">Who Is This For</h2>
          <ul className="list-disc pl-6 text-[#5B6B7F] space-y-2 mb-16">
            {s.whoIsItFor.map((w) => <li key={w}>{w}</li>)}
          </ul>
          <h2 className="text-2xl font-bold text-navy mb-6">FAQs</h2>
          <div className="space-y-4 mb-16">
            {s.faqs.map((f) => (
              <details key={f.q} className="p-4 rounded-2xl border border-grey-border bg-white">
                <summary className="font-semibold text-navy cursor-pointer">{f.q}</summary>
                <p className="text-[#5B6B7F] mt-2">{f.a}</p>
              </details>
            ))}
          </div>
          <section className="text-center py-12 rounded-3xl bg-[#0A2342] text-white">
            <h2 className="text-2xl font-bold mb-4">Ready to get started?</h2>
            <Link to="/contact" className="inline-block px-6 py-3 rounded-full bg-lime text-navy font-semibold">Book Consultation</Link>
          </section>
        </div>
      </section>
    </main>
  )
}