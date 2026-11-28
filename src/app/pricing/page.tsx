import { PricingCard } from '@/components/PricingCard'

const plans = [
  {
    name: 'Basic',
    price: { monthly: 3.99, yearly: 47.88 },
    features: [
      'Access to 6500+ servers',
      '10 simultaneous connections',
      'WireGuard & OpenVPN protocols',
      'No activity tracking',
      '24/7 customer support',
      'Kill switch protection',
    ],
    ctaText: 'Get Basic',
    href: '/signup?plan=basic',
  },
  {
    name: 'Pro',
    price: { monthly: 5.99, yearly: 71.88 },
    features: [
      'Everything in Basic',
      'Dedicated IP address',
      'Double VPN (multi-hop)',
      'Ad & tracker blocker',
      'Split tunneling',
      'P2P optimized servers',
    ],
    ctaText: 'Get Pro',
    isPopular: true,
    href: '/signup?plan=pro',
  },
  {
    name: 'Enterprise',
    price: { monthly: 12.99, yearly: 155.88 },
    features: [
      'Everything in Pro',
      'Team management dashboard',
      'Centralized billing',
      'Priority support (SLA)',
      'Custom server deployment',
      'API access',
    ],
    ctaText: 'Contact Sales',
    href: '/contact?plan=enterprise',
  },
]

export default function PricingPage() {
  return (
    <div className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">Simple, Transparent Pricing</h1>
          <p className="text-navy-300 text-lg max-w-2xl mx-auto">
            All plans include a 30-day money-back guarantee. No hidden fees. Cancel anytime.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <PricingCard key={index} {...plan} />
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-navy-400">
            Not sure which plan?{' '}
            <a href="/contact" className="text-cyan-400 hover:underline font-medium">
              Contact our team
            </a>{' '}
            for a personalized recommendation.
          </p>
        </div>
      </div>
    </div>
  )
}