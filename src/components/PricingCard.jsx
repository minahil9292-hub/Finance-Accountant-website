import Button from './Button'

export default function PricingCard({ plan, index = 0 }) {
  return (
    <div
      className={`relative rounded-2xl p-8 flex flex-col transition-all duration-300 hover:-translate-y-1 ${
        plan.highlighted
          ? 'bg-gradient-to-br from-brand-600 to-brand-800 text-white shadow-xl scale-[1.02]'
          : 'bg-white border border-gray-100 shadow-sm hover:shadow-lg'
      }`}
      style={{ animationDelay: `${index * 100}ms` }}
    >
      {plan.highlighted && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 text-xs font-bold text-white bg-accent-500 rounded-full shadow-sm">
          MOST POPULAR
        </span>
      )}
      <div className="mb-6">
        <h3 className={`text-lg font-bold mb-2 ${plan.highlighted ? 'text-white' : 'text-gray-900'}`}>
          {plan.name}
        </h3>
        <p className={`text-sm ${plan.highlighted ? 'text-white/80' : 'text-gray-500'}`}>
          {plan.description}
        </p>
      </div>
      <div className="mb-6">
        <span className={`text-4xl font-extrabold ${plan.highlighted ? 'text-white' : 'text-gray-900'}`}>
          ${plan.price}
        </span>
        <span className={`text-sm ml-1 ${plan.highlighted ? 'text-white/70' : 'text-gray-500'}`}>
          {plan.period}
        </span>
      </div>
      <ul className="space-y-3 mb-8 flex-1">
        {plan.features.map((feature, i) => (
          <li key={i} className="flex items-start gap-3 text-sm">
            <span className={`mt-0.5 flex-shrink-0 ${plan.highlighted ? 'text-white' : 'text-brand-600'}`}>
              ✓
            </span>
            <span className={plan.highlighted ? 'text-white/90' : 'text-gray-600'}>
              {feature}
            </span>
          </li>
        ))}
      </ul>
      <Button
        variant={plan.highlighted ? 'accent' : 'outline'}
        size="lg"
        className="w-full"
      >
        {plan.cta}
      </Button>
    </div>
  )
}