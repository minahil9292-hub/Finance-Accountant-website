import { Check } from 'lucide-react'
import { motion } from 'framer-motion'
import { FadeUp } from '../components/animations'
import { STATS } from '../data/siteStats'
import '../components/hero/about.css'

const checklist = [
  'Certified professionals with decades of combined experience',
  'Personalized financial strategies for every client',
  'Transparent communication and reliable support',
]

export default function About() {
  return (
    <section id="about" className="about-section">
      <div className="section-container">
        <div className="about-grid">
          {/* LEFT — Text */}
          <div>
            <FadeUp>
            <span className="inline-block text-[13px] font-bold tracking-[0.12em] uppercase text-lime mb-4">
              About Us
            </span>
            <h2
              className="text-[clamp(2rem,3.6vw,2.8rem)] font-heading font-bold text-navy mb-5"
              style={{ lineHeight: 1.2 }}
            >
              Your Trusted Partner in Financial Excellence
            </h2>
            <p className="text-[#5B6B7F] text-[1.05rem] leading-[1.75] mb-4">
              With over {STATS.years} years of experience, we have helped hundreds of businesses navigate the complexities of financial management. Our approach combines deep expertise with a genuine commitment to your success.
            </p>
            <p className="text-[#5B6B7F] text-[1.05rem] leading-[1.75] mb-8">
              We believe that clear financial insight empowers better decisions. Every client receives personalized attention and a dedicated professional who understands their unique goals and challenges.
            </p>
          </FadeUp>

            <ul className="about-checklist mb-8">
              {checklist.map((item, i) => (
                <li key={i}>
                  <span className="about-checklist__icon">
                    <Check stroke="#5DB82E" strokeWidth={3} />
                  </span>
                  <span className="text-[#5B6B7F] text-sm sm:text-base">{item}</span>
                </li>
              ))}
            </ul>

            <div className="about-cta">
              <button className="group inline-flex items-center justify-center gap-2 rounded-full bg-lime px-7 py-3.5 text-[14px] font-semibold text-navy shadow-[0_4px_14px_rgba(126,211,72,0.30)] transition-all duration-250 hover:-translate-y-0.5 hover:shadow-[0_8px_22px_rgba(126,211,72,0.40)]">
                Learn More About Us
                <span className="text-xs group-hover:translate-x-1 transition-transform">→</span>
              </button>
            </div>
          </div>

          {/* RIGHT — Image with badge */}
          <div>
            <div className="about-image-wrap">
              <motion.img
                src="/images/about_image_1.jpg"
                alt="Tadbeer team reviewing financial reports"
                className="about-img" loading="eager"
                initial={{ opacity: 0, x: 60 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7, ease: 'easeOut' }}
              />
              <motion.div
                className="about-badge"
                initial={{ opacity: 0, scale: 0.6 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, ease: 'easeOut', delay: 0.3 }}
              >
                <div>
                  <div className="about-badge__number">{STATS.years}</div>
                  <div className="about-badge__label">Years of Experience</div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}