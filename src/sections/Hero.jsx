import HeroDashboard from '../components/hero/HeroDashboard'
import HeroTrustCards from '../components/hero/HeroTrustCards'
import '../components/hero/hero.css'
import '../components/hero/hero-animations.css'

export default function Hero() {
  return (
    <section
      id="home"
      className="relative w-full min-h-screen min-h-[100svh] flex items-center overflow-hidden hero-section"
      style={{
        backgroundColor: '#F8F9F5',
        // Fine grid (48px) + soft lime glow at top. No mask-image here — a mask
        // on the section would fade ALL children too, not just the background.
        backgroundImage:
          'radial-gradient(ellipse at top, rgba(126,211,72,0.18), transparent 60%), linear-gradient(rgba(10,35,66,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(10,35,66,0.04) 1px, transparent 1px)',
        backgroundSize: 'auto, 48px 48px, 48px 48px',
        backgroundRepeat: 'no-repeat, repeat, repeat',
        backgroundPosition: 'center top, center top, center top',
      }}
    >
      <div className="relative section-container w-full hero-inner">
        <div className="hero-grid">
          {/* LEFT — Content (visible by default, CSS-only entrance animation) */}
            <div className="hero-fade">
              <div className="hero-badge inline-flex items-center gap-2 rounded-full border border-navy/20 bg-white px-4 py-1.5 text-[11px] font-medium text-navy tracking-wider mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-lime" />
              TRUSTED FINANCIAL PARTNERS&nbsp;&middot;&nbsp;PAKISTAN
            </div>

              <h1
                className="hero-title font-heading font-bold text-[clamp(2.4rem,4.6vw,4rem)] leading-[1.1] tracking-tight mb-5 text-navy"
              style={{ lineHeight: 1.1 }}
            >
              Your Financial Growth,{' '}
              <span
                style={{
                  background: 'linear-gradient(90deg, #7ED348, #3FB950, #7ED348)',
                  backgroundSize: '200% auto',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  animation: 'gradientMove 6s linear infinite',
                }}
              >
                Our Expertise.
              </span>
            </h1>

              <p className="hero-text text-[#5B6B7F] text-lg leading-relaxed mb-7 max-w-[540px]">
              We deliver comprehensive accounting, tax, and business advisory services designed to simplify your finances and accelerate your growth.
            </p>

              <div className="hero-buttons flex flex-col sm:flex-row gap-4">
              <a href="#contact" className="btn-primary">Book a Consultation →</a>
              <a href="#services" className="btn-link">View Our Services <span>→</span></a>
            </div>

              <div className="trust-row">
                <HeroTrustCards />
              </div>
          </div>

          {/* RIGHT — Dashboard mockup (visible by default, CSS-only entrance animation) */}
            <div className="dash-card">
            <HeroDashboard />
          </div>
        </div>
      </div>
    </section>
  )
}