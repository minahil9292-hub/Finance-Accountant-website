import Button from '../components/Button'
import { pricingPlans } from '../data'

export default function Pricing() {
  return (
    <section id="pricing" className="section bg-white">
      <div className="section-container">
        <div className="section-heading">
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-navy mb-4">
            Pricing Plans
          </h2>
          <p className="max-w-2xl mx-auto">
            Transparent, flexible pricing designed to fit businesses of every size.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {pricingPlans.map((plan, i) => (
            <div
              key={i}
              className={`rounded-2xl p-8 flex flex-col ${
                plan.highlighted
                  ? 'bg-navy text-white shadow-card relative lg:scale-105'
                  : 'bg-white border border-grey-border shadow-card'
              }`}
            >
              {plan.highlighted && (
                <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-lime text-navy text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wide">
                  Most Popular
                </span>
              )}
              <h3 className={`text-xl font-heading font-bold mb-2 ${plan.highlighted ? 'text-white' : 'text-navy'}`}>
                {plan.name}
              </h3>
              <p className={`text-sm mb-6 ${plan.highlighted ? 'text-white/70' : 'text-grey-text'}`}>
                {plan.description}
              </p>
              <div className="flex items-baseline gap-1 mb-6">
                <span className={`text-4xl font-heading font-bold ${plan.highlighted ? 'text-lime' : 'text-navy'}`}>
                  {plan.price}
                </span>
                <span className={`text-sm ${plan.highlighted ? 'text-white/60' : 'text-grey-text'}`}>{plan.period}</span>
              </div>
              <ul className="space-y-3 mb-8 flex-grow">
                {plan.features.map((feature, j) => (
                  <li key={j} className="flex items-start gap-3 text-sm">
                    <span className={`mt-1 w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 ${plan.highlighted ? 'bg-lime/20' : 'bg-lime/15'}`}>
                      <span className="w-2 h-2 rounded-full bg-lime" />
                    </span>
                    <span className={plan.highlighted ? 'text-white/90' : 'text-grey-text'}>{feature}</span>
                  </li>
                ))}
              </ul>
              <Button
                variant={plan.highlighted ? 'primary' : 'outline'}
                size="lg"
                className={plan.highlighted ? 'w-full' : 'w-full border-navy text-navy hover:bg-navy hover:text-white'}
              >
                {plan.cta}
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}