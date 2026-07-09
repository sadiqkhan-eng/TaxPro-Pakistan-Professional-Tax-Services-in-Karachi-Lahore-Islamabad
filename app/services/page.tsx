import Container from '@/components/ui/Container';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Link from 'next/link';

export default function ServicesPage() {
  const services = [
    {
      title: 'Income Tax Filing',
      description: 'Complete income tax return preparation and filing for individuals and salaried employees.',
      features: [
        'Salary income tax calculation',
        'Business income assessment',
        'Capital gains computation',
        'Tax optimization strategies',
        'FBR e-filing support',
      ],
      price: 'From PKR 5,000',
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      ),
    },
    {
      title: 'Sales Tax Returns',
      description: 'Monthly and quarterly sales tax return filing with complete documentation.',
      features: [
        'Monthly STR filing',
        'Input/output tax reconciliation',
        'Sales tax refund claims',
        'Audit support',
        'Compliance monitoring',
      ],
      price: 'From PKR 8,000/month',
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
    },
    {
      title: 'Corporate Tax',
      description: 'Comprehensive corporate tax planning and compliance for companies.',
      features: [
        'Annual tax return filing',
        'Quarterly advance tax',
        'Minimum tax calculation',
        'Tax planning & advisory',
        'Transfer pricing documentation',
      ],
      price: 'From PKR 25,000',
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
      ),
    },
    {
      title: 'Withholding Tax',
      description: 'Withholding tax compliance and monthly statement filing.',
      features: [
        'Monthly WHT statements',
        'Withholding tax calculations',
        'Certificate issuance',
        'Reconciliation services',
        'FBR compliance',
      ],
      price: 'From PKR 6,000/month',
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
        </svg>
      ),
    },
    {
      title: 'Tax Advisory',
      description: 'Expert tax consultation and strategic planning for businesses.',
      features: [
        'Tax structure optimization',
        'Investment planning',
        'Dispute resolution',
        'FBR audit support',
        'Compliance review',
      ],
      price: 'Custom pricing',
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
      ),
    },
    {
      title: 'NTN Registration',
      description: 'Complete NTN and STRN registration services for new businesses.',
      features: [
        'NTN registration',
        'STRN registration',
        'CNIC verification',
        'Business registration',
        'Fast processing',
      ],
      price: 'PKR 3,000',
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0m-5 8a2 2 0 100-4 2 2 0 000 4zm0 0c1.306 0 2.417.835 2.83 2M9 14a3.001 3.001 0 00-2.83 2M15 11h3m-3 4h2" />
        </svg>
      ),
    },
  ];

  return (
    <div className="py-12 bg-white dark:bg-zinc-950">
      <Container>
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-zinc-900 dark:text-white mb-4">
            Our Tax Services
          </h1>
          <p className="text-xl text-zinc-600 dark:text-zinc-400 max-w-3xl mx-auto">
            Comprehensive tax solutions for individuals and businesses across Pakistan.
            Expert services in Karachi, Lahore, Islamabad, and nationwide.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {services.map((service, index) => (
            <Card key={index} hover className="flex flex-col">
              <div className="text-emerald-600 dark:text-emerald-400 mb-4">
                {service.icon}
              </div>
              <h3 className="text-2xl font-semibold text-zinc-900 dark:text-white mb-2">
                {service.title}
              </h3>
              <p className="text-zinc-600 dark:text-zinc-400 mb-4">
                {service.description}
              </p>
              <ul className="space-y-2 mb-6 flex-1">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-sm text-zinc-600 dark:text-zinc-400">
                    <svg className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
              <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800">
                <p className="text-lg font-semibold text-emerald-600 dark:text-emerald-400 mb-4">
                  {service.price}
                </p>
                <Link href="/contact">
                  <Button className="w-full">Get Started</Button>
                </Link>
              </div>
            </Card>
          ))}
        </div>

        <Card className="bg-gradient-to-br from-emerald-50 to-blue-50 dark:from-emerald-950 dark:to-blue-950 border-emerald-200 dark:border-emerald-800">
          <div className="text-center py-8">
            <h2 className="text-3xl font-bold text-zinc-900 dark:text-white mb-4">
              Need a Custom Solution?
            </h2>
            <p className="text-xl text-zinc-600 dark:text-zinc-400 mb-6 max-w-2xl mx-auto">
              We offer tailored tax packages for businesses with specific requirements.
              Contact us for a personalized quote.
            </p>
            <Link href="/contact">
              <Button size="lg">
                Contact Our Team
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Button>
            </Link>
          </div>
        </Card>
      </Container>
    </div>
  );
}
