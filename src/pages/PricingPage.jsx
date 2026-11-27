import { Link } from 'react-router-dom'
import { Check } from 'lucide-react'
import { FadeUp, StaggerContainer, StaggerItem, TiltCard } from '../components/animations'
import PageBanner from '../components/PageBanner'

const plans = [
  { name: 'Starter', price: 'PKR 5,000', features: ['NTN & tax profile setup', 'Basic bookkeeping setup', 'Annual income tax return filing', 'Email support', '1 consultation session'], popular: false },
  { name: 'Growth', price: 'PKR 15,000', features: ['Everything in Starter', 'Monthly bookkeeping & reports', 'Sales tax returns', 'SECP compliance support', 'Cash flow & budget planning', 'Phone & WhatsApp support'], popular: true },
  { name: 'Premium', price: 'PKR 35,000', features: ['Everything in Growth', 'Dedicated accountant & advisor', 'Payroll & withholding tax', 'Audit preparation & support', 'Quarterly strategy review', 'Priority support within 24h'], popular: false },
]

const compare = [
  ['Bookkeeping', 'Basic', 'Monthly', 'Monthly + Payroll'],
  ['Tax Returns', 'Annual', 'Monthly', 'Monthly + Withholding'],
  ['SECP Compliance', '—', 'Included', 'Included'],
  ['Dedicated Advisor', '—', '—', 'Included'],
  ['Support', 'Email', 'Phone & WhatsApp', 'Priority 24h'],
]

const addons = [
  { name: 'Company Registration', price: 'PKR 25,000 one-time' },
  { name: 'Payroll Management', price: 'PKR 5,000/month' },
  { name: 'Audit Support', price: 'Custom quote' },
]

export default function Pricing() {
  return (
    <main>
      <PageBanner
        label="PRICING"
        title="Transparent"
        highlight="Pricing"
        description="Clear, straightforward pricing with no hidden fees."
        image="/images/banner_image_1.jpg"
        primaryBtn={{ to: '/contact', label: 'Book Consultation' }}
        secondaryBtn={{ to: '/services', label: 'All Services' }}
      />
      <section className="py-20">
        <div className="container max-w-6xl mx-auto px-6">
          <StaggerContainer className="grid md:grid-cols-3 gap-8">
            {plans.map((p) => (
              <StaggerItem key={p.name} className={`rounded-3xl bg-white p-8 shadow-[0_12px_30px_rgba(10,35,66,0.08)] ${p.popular ? 'border-2 border-lime' : 'border border-grey-border'}`}>
                <TiltCard className="h-full">
                {p.popular && <span className="inline-block mb-4 px-3 py-1 rounded-full bg-lime text-navy text-xs font-bold">Most Popular</span>}
                <h3 className="text-xl font-bold text-navy">{p.name}</h3>
                <p className="text-2xl font-bold text-navy mt-2">{p.price}<span className="text-sm text-[#5B6B7F] font-normal">/month</span></p>
                <ul className="space-y-3 my-6">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-sm text-[#5B6B7F]"><Check size={18} className="text-lime shrink-0 mt-0.5" /><span>{f}</span></li>
                  ))}
                </ul>
<Link to="/contact" className="block text-center px-6 py-3 rounded-full bg-lime text-navy font-semibold">Get Started</Link>
              </TiltCard>
            </StaggerItem>
            ))}
          </StaggerContainer>

          <FadeUp className="mt-20">
            <h2 className="text-2xl font-bold text-navy mb-6 text-center">Compare Plans</h2>
            <div className="overflow-x-auto rounded-2xl border border-grey-border bg-white">
              <table className="w-full text-sm">
                <thead><tr className="bg-[#F8F9F5] text-navy"><th className="p-4 text-left">Feature</th><th className="p-4">Starter</th><th className="p-4">Growth</th><th className="p-4">Premium</th></tr></thead>
                <tbody>
                  {compare.map((row) => (
                    <tr key={row[0]} className="border-t border-grey-border text-[#5B6B7F]">
                      {row.map((c, i) => <td key={i} className={`p-4 ${i === 0 ? 'text-left font-semibold text-navy' : 'text-center'}`}>{c}</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </FadeUp>

          <FadeUp className="mt-20">
            <h2 className="text-2xl font-bold text-navy mb-6 text-center">Optional Add-Ons</h2>
            <StaggerContainer className="grid sm:grid-cols-3 gap-6">
              {addons.map((a) => (
                <StaggerItem key={a.name} className="p-6 rounded-2xl border border-grey-border bg-white text-center">
                  <p className="font-semibold text-navy">{a.name}</p>
                  <p className="text-[#5B6B7F] text-sm mt-1">{a.price}</p>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </FadeUp>
        </div>
      </section>
    </main>
  )
}