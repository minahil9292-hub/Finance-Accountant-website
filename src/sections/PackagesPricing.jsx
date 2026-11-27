import { Link } from 'react-router-dom'
import { Check } from 'lucide-react'
import { FadeUp, StaggerContainer, StaggerItem, TiltCard, TextReveal } from '../components/animations'

const plans = [
  { name: 'Starter', price: 'PKR 5,000', period: '/month', features: ['NTN & tax profile setup', 'Basic bookkeeping setup', 'Annual tax return filing', 'Email support'], popular: false },
  { name: 'Growth', price: 'PKR 15,000', period: '/month', features: ['Everything in Starter', 'Monthly books & reports', 'Sales tax returns', 'SECP compliance support'], popular: true },
  { name: 'Premium', price: 'PKR 35,000', period: '/month', features: ['Everything in Growth', 'Dedicated accountant', 'Payroll & withholding tax', 'Audit preparation support'], popular: false },
]

export default function PackagesPricing() {
  return (
    <section className="section bg-grey-light">
      <div className="section-container">
        <FadeUp>
          <div className="section-heading">
            <h2 className="text-3xl sm:text-4xl font-heading font-bold text-navy mb-4"><TextReveal text="Our Pricing Plans" /></h2>
            <p className="max-w-2xl mx-auto">Simple plans for every stage of your business.</p>
          </div>
        </FadeUp>
        <StaggerContainer className="grid md:grid-cols-3 gap-8">
          {plans.map((p) => (
            <StaggerItem key={p.name} className={`bg-white rounded-card p-8 shadow-card border flex flex-col ${p.popular ? 'border-2 border-lime' : 'border-grey-border'}`}>
              <TiltCard className="flex flex-col h-full">
              {p.popular && <span className="inline-block mb-4 px-3 py-1 rounded-full bg-lime text-navy text-xs font-bold self-start">Most Popular</span>}
              <h3 className="text-xl font-bold text-navy">{p.name}</h3>
              <p className="text-2xl font-bold text-navy mt-2">{p.price}<span className="text-sm text-[#5B6B7F] font-normal">{p.period}</span></p>
              <ul className="space-y-3 my-6 flex-grow">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm text-[#5B6B7F]">
                    <Check size={18} className="text-lime shrink-0 mt-0.5" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <Link to="/contact" className="block text-center px-6 py-3 rounded-full bg-lime text-navy font-semibold">Get Started</Link>
              </TiltCard>
            </StaggerItem>
          ))}
        </StaggerContainer>
        <FadeUp className="text-center mt-8">
          <Link to="/pricing" className="text-navy font-semibold underline">View full pricing →</Link>
        </FadeUp>
      </div>
    </section>
  )
}