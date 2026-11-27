import { useEffect, useState } from 'react'
import { Star } from 'lucide-react'
import { testimonials } from '../data'

function Avatar({ name, image }) {
  const [failed, setFailed] = useState(false)
  const initials = name.split(' ').map(n => n[0]).join('')
  return (
    <div className="w-[52px] h-[52px] rounded-full overflow-hidden relative flex-shrink-0 border-2 border-[rgba(126,211,72,0.6)]" style={{ fontSize: 0 }}>
      {!failed && (
        <img src={image} alt={name} className="avatar-img" loading="lazy" onError={() => setFailed(true)} />
      )}
      {failed && (
        <span className="absolute inset-0 flex items-center justify-center text-navy font-bold text-sm" style={{ fontSize: '0.875rem' }}>{initials}</span>
      )}
    </div>
  )
}

export default function Testimonials() {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  useEffect(() => {
    if (paused) return
    const id = setInterval(() => setActive((a) => (a + 1) % testimonials.length), 5000)
    return () => clearInterval(id)
  }, [paused])
  return (
    <section className="section bg-grey-light" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="section-container">
        <div className="section-heading">
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-navy mb-4">
            What Our Clients Say
          </h2>
          <p className="max-w-2xl mx-auto">
            Trusted by business owners and finance leaders who value expertise and reliability.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <div key={i} className="bg-white rounded-card p-8 shadow-card border border-grey-border flex flex-col">
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} size={16} fill="#F5B301" color="#F5B301" />
                ))}
              </div>
              <p className="text-grey-text text-sm mb-6 leading-relaxed flex-grow">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <Avatar name={t.name} image={t.image} />
                <div>
                  <div className="text-navy font-semibold text-sm">{t.name}</div>
                  <div className="text-grey-text text-xs">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="dot-row mt-10">
          {testimonials.map((_, i) => (
            <span key={i} className={i === active ? 'active' : ''} onClick={() => setActive(i)} />
          ))}
        </div>
      </div>
    </section>
  )
}