import Button from '../components/Button'
import '../components/hero/cta.css'

export default function CTA() {
  return (
    <section
      id="contact"
      className="cta-section relative overflow-hidden"
      style={{
        padding: '96px 0',
        background: 'linear-gradient(135deg, #F4FBEA 0%, #E6F6D3 50%, #F8F9F5 100%)',
      }}
    >
      {/* Soft lime glow — top-left */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(circle at 20% 20%, rgba(126,211,72,0.28), transparent 50%)',
          zIndex: 0,
        }}
      />
      {/* Soft navy glow — bottom-right */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(circle at 85% 80%, rgba(10,35,66,0.08), transparent 55%)',
          zIndex: 0,
        }}
      />

      <div className="section-container relative text-center" style={{ position: 'relative', zIndex: 1 }}>
        <h2
          className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-navy mb-6"
          style={{ lineHeight: 1.2 }}
        >
          Ready to Take Control of Your Finances?
        </h2>
        <p className="text-[#5B6B7F] max-w-2xl mx-auto mb-10 text-lg leading-relaxed">
          Tadbeer Business Consultant is here to help. Schedule a consultation with our experts and take the first step toward financial clarity and growth.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            variant="primary"
            size="lg"
            showIcon
            className="bg-navy text-white border-0 shadow-[0_10px_24px_rgba(10,35,66,0.25)] hover:-translate-y-0.5"
          >
            Book a Consultation
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="border-2 border-navy text-navy bg-transparent hover:bg-navy hover:text-white"
          >
            Contact Us
          </Button>
        </div>
      </div>
    </section>
  )
}