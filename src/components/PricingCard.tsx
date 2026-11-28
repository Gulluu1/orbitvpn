interface PricingCardProps {
  name: string
  price: { monthly: number; yearly: number }
  features: string[]
  ctaText: string
  isPopular?: boolean
  href: string
}

export function PricingCard({ name, price, features, ctaText, isPopular = false, href }: PricingCardProps) {
  return (
    <div
      className={`relative rounded-2xl p-8 ${
        isPopular
          ? 'bg-navy-900 border-2 border-cyan-500 scale-105 z-10'
          : 'bg-navy-900/60 border border-cyan-500/10 hover:border-cyan-500/30'
      } transition-all duration-300`}
    >
      {isPopular && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-cyan-500 text-navy-950 text-sm font-semibold rounded-full">
          Most Popular
        </div>
      )}

      <h3 className="text-xl font-bold text-white mb-2">{name}</h3>
      <div className="mb-6">
        <span className="text-4xl font-bold text-white">${price.monthly}</span>
        <span className="text-navy-400 ml-1">/month</span>
        <p className="text-sm text-navy-500 mt-1">
          Billed yearly: <span className="text-cyan-400 font-medium">${price.yearly}/year</span>
        </p>
      </div>

      <ul className="space-y-3 mb-8" role="list">
        {features.map((feature, index) => (
          <li key={index} className="flex items-start space-x-3">
            <svg
              className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <span className="text-navy-300">{feature}</span>
          </li>
        ))}
      </ul>

      <a
        href={href}
        className={`block w-full py-3 px-4 rounded-lg text-center font-semibold transition-all ${
          isPopular
            ? 'bg-cyan-500 text-navy-950 hover:bg-cyan-400'
            : 'bg-navy-950 border border-cyan-500/20 text-navy-300 hover:border-cyan-500 hover:text-cyan-400'
        }`}
      >
        {ctaText}
      </a>
    </div>
  )
}