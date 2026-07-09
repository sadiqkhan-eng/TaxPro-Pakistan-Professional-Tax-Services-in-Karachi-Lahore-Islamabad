import Container from '@/components/ui/Container';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Link from 'next/link';

export default function PricingPage() {
  const plans = [
    {
      name: 'Individual',
      price: '5,000',
      period: 'per filing',
      description: 'Perfect for salaried individuals and freelancers',
      features: [
        'Income tax return filing',
        'Tax calculation & optimization',
        'FBR e-filing support',
        'Email support',
        'Deadline reminders',
        'Basic tax consultation',
      ],
      cta: 'Get Started',
      popular: false,
    },
    {
      name: 'Business',
      price: '15,000',
      period: 'per month',
      description: 'Ideal for small to medium businesses',
      features: [
        'Everything in Individual',
        'Sales tax returns (monthly)',
        'Withholding tax statements',
        'Quarterly advance tax',
        'Priority support',
        'Dedicated tax consultant',
        'Audit assistance',
        'Tax planning sessions',
      ],
      cta: 'Start Free Trial',
      popular: true,
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      period: 'contact us',
      description: 'For large corporations with complex needs',
      features: [
        'Everything in Business',
        'Corporate tax planning',
        'Transfer pricing documentation',
        'Multiple entity management',
        'Custom integrations',
        '24/7 priority support',
        'On-site consultation',
        'Compliance monitoring',
        'Legal representation',
      ],
      cta: 'Contact Sales',
      popular: false,
    },
  ];

  const addons = [
    {
      name: 'NTN Registration',
      price: 'PKR 3,000',
      description: 'One-time registration service',
    },
    {
      name: 'Tax Audit Support',
      price: 'PKR 50,000+',
      description: 'Per audit case',
    },
    {
      name: 'Appeal Filing',
      price: 'PKR 25,000+',
      description: 'FBR appeal representation',
    },
    {
      name: 'Financial Statements',
      price: 'PKR 20,000+',
      description: 'Annual financial reporting',
    },
  ];

  return (
    <div className="py-12 bg-white dark:bg-zinc-950">
      <Container>
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-zinc-900 dark:text-white mb-4">
            Simple, Transparent Pricing
          </h1>
          <p className="text-xl text-zinc-600 dark:text-zinc-400 max-w-3xl mx-auto">
            Choose the plan that fits your needs. All plans include FBR-compliant filing and expert support.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {plans.map((plan, index) => (
            <Card
              key={index}
              hover
              className={`flex flex-col relative ${
                plan.popular
                  ? 'border-2 border-emerald-500 dark:border-emerald-400 shadow-xl'
                  : ''
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="bg-emerald-600 text-white px-4 py-1 rounded-full text-sm font-semibold">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-zinc-900 dark:text-white mb-2">
                  {plan.name}
                </h3>
                <p className="text-zinc-600 dark:text-zinc-400 text-sm mb-4">
                  {plan.description}
                </p>
                <div className="flex items-baseline justify-center gap-2">
                  <span className="text-4xl font-bold text-zinc-900 dark:text-white">
                    {plan.price === 'Custom' ? plan.price : `PKR ${plan.price}`}
                  </span>
                  {plan.price !== 'Custom' && (
                    <span className="text-zinc-600 dark:text-zinc-400">
                      /{plan.period}
                    </span>
                  )}
                </div>
              </div>

              <ul className="space-y-3 mb-8 flex-1">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-sm">
                    <svg
                      className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span className="text-zinc-600 dark:text-zinc-400">{feature}</span>
                  </li>
                ))}
              </ul>

              <Link href={plan.name === 'Enterprise' ? '/contact' : '/signup'}>
                <Button
                  variant={plan.popular ? 'primary' : 'outline'}
                  className="w-full"
                >
                  {plan.cta}
                </Button>
              </Link>
            </Card>
          ))}
        </div>

        <div className="mb-16">
          <h2 className="text-3xl font-bold text-zinc-900 dark:text-white mb-8 text-center">
            Add-on Services
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {addons.map((addon, index) => (
              <Card key={index} hover>
                <h3 className="text-lg font-semibold text-zinc-900 dark:text-white mb-2">
                  {addon.name}
                </h3>
                <p className="text-2xl font-bold text-emerald-600 dark:text-emerald-400 mb-2">
                  {addon.price}
                </p>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">
                  {addon.description}
                </p>
              </Card>
            ))}
          </div>
        </div>

        <Card className="bg-zinc-50 dark:bg-zinc-900">
          <div className="text-center py-8">
            <h2 className="text-2xl font-bold text-zinc-900 dark:text-white mb-4">
              Frequently Asked Questions
            </h2>
            <div className="max-w-3xl mx-auto text-left space-y-6">
              <div>
                <h3 className="font-semibold text-zinc-900 dark:text-white mb-2">
                  Do you offer refunds?
                </h3>
                <p className="text-zinc-600 dark:text-zinc-400">
                  Yes, we offer a 7-day money-back guarantee if you're not satisfied with our service.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-zinc-900 dark:text-white mb-2">
                  Can I upgrade or downgrade my plan?
                </h3>
                <p className="text-zinc-600 dark:text-zinc-400">
                  Absolutely! You can change your plan at any time. Changes take effect immediately.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-zinc-900 dark:text-white mb-2">
                  What payment methods do you accept?
                </h3>
                <p className="text-zinc-600 dark:text-zinc-400">
                  We accept bank transfers, credit/debit cards, and JazzCash/EasyPaisa payments.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-zinc-900 dark:text-white mb-2">
                  Is my data secure?
                </h3>
                <p className="text-zinc-600 dark:text-zinc-400">
                  Yes, we use bank-level encryption and comply with all data protection regulations.
                </p>
              </div>
            </div>
          </div>
        </Card>
      </Container>
    </div>
  );
}
