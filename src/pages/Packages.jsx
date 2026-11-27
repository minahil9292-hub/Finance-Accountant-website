import { Link } from 'react-router-dom'
import { Check } from 'lucide-react'
import { StaggerContainer, StaggerItem } from '../components/animations'
import PageBanner from '../components/PageBanner'

const plans = [
  {
    name: 'STARTER',
    for: 'For new businesses and freelancers',
    features: [
      'NTN registration and tax profile setup',
      'Basic bookkeeping setup',
      'Annual income tax return filing',
      'Email support',
      '1 consultation session',
    ],
    popular: false,
  },
  {
    name: 'GROWTH',
    for: 'For growing SMEs',
    features: [
      'Everything in Starter',
      'Monthly bookkeeping and financial reports',
      'Sales tax registration and monthly returns',
      'SECP compliance support',
      'Cash flow and budget planning',
      'Phone and WhatsApp support',
    ],
    popular: true,
  },
  {
    name: 'PREMIUM',
    for: 'For established companies',
    features: [
      'Everything in Growth',
      'Dedicated accountant and advisor',
      'Payroll and withholding tax management',
      'Audit preparation and support',
      'Quarterly strategy and growth review',
      'Priority support within 24 hours',
    ],
    popular: false,
  },
]

export default function Packages() {
  return (
    <main>
      <PageBanner
        label="OUR PACKAGES"
        title="Choose the Right Package for Your"
        highlight="Business"
        description="Flexible service bundles designed for startups, growing SMEs and established companies."
        image="/images/banner_image_1.jpg"
        primaryBtn={{ to: '/contact', label: 'Book Consultation' }}
        secondaryBtn={{ to: '/pricing', label: 'View Pricing' }}
      />
      <section className="py-20">
        <div className="container max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-navy text-center">Our Service Packages</h2>
          <p className="text-center text-[#5B6B7F] mt-2 mb-12">Every package is tailored to your business stage and goals.</p>
          <StaggerContainer className="grid md:grid-cols-3 gap-8">
            {plans.map((p) => (
              <StaggerItem key={p.name} className={`rounded-3xl bg-white p-8 shadow-[0_12px_30px_rgba(10,35,66,0.08)] transition-transform hover:-translate-y-1 ${p.popular ? 'border-2 border-lime' : 'border border-grey-border'}`}>
                {p.popular && <span className="inline-block mb-4 px-3 py-1 rounded-full bg-lime text-navy text-xs font-bold">Most Popular</span>}
                <h3 className="text-xl font-bold text-navy">{p.name}</h3>
                <p className="text-sm text-[#5B6B7F] mt-1 mb-6">{p.for}</p>
                <ul className="space-y-3 mb-8">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-sm text-[#5B6B7F]">
                      <Check size={18} className="text-lime shrink-0 mt-0.5" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <Link to="/contact" className="block text-center px-6 py-3 rounded-full bg-lime text-navy font-semibold">Get Started</Link>
              </StaggerItem>
            ))}
          </StaggerContainer>
          <div className="text-center mt-14">
            <p className="text-navy font-semibold mb-4">Not sure which package fits you?</p>
            <Link to="/contact" className="inline-block px-6 py-3 rounded-full border-2 border-navy text-navy font-semibold">Talk to an Expert</Link>
          </div>
        </div>
      </section>
    </main>
  )
}