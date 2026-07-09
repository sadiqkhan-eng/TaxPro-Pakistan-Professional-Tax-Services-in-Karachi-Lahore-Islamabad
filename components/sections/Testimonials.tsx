import Container from '@/components/ui/Container';
import Card from '@/components/ui/Card';

export default function Testimonials() {
  const testimonials = [
    {
      name: 'Ahmed Hassan',
      role: 'CEO, Tech Solutions Karachi',
      image: '👨‍💼',
      content: 'TaxPro simplified our corporate tax filing completely. What used to take weeks now takes hours. The automated calculations are accurate and FBR-compliant.',
      rating: 5,
    },
    {
      name: 'Fatima Khan',
      role: 'Freelance Designer, Lahore',
      image: '👩‍💻',
      content: 'As a freelancer, managing taxes was overwhelming. TaxPro made it simple with clear guidance and automatic deadline reminders. Highly recommend!',
      rating: 5,
    },
    {
      name: 'Bilal Malik',
      role: 'Restaurant Owner, Islamabad',
      image: '👨‍🍳',
      content: 'Sales tax filing used to be a nightmare. TaxPro handles everything seamlessly. The support team is responsive and knowledgeable about Pakistan tax laws.',
      rating: 5,
    },
  ];

  return (
    <section className="py-20 bg-zinc-50 dark:bg-zinc-900">
      <Container>
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-zinc-900 dark:text-white mb-4">
            Trusted by Pakistani Businesses
          </h2>
          <p className="text-xl text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
            Join hundreds of businesses across Pakistan who simplified their tax compliance
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="flex flex-col">
              <div className="flex items-center gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              <p className="text-zinc-600 dark:text-zinc-400 mb-6 flex-1">
                "{testimonial.content}"
              </p>

              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-emerald-100 dark:bg-emerald-950 rounded-full flex items-center justify-center text-2xl">
                  {testimonial.image}
                </div>
                <div>
                  <p className="font-semibold text-zinc-900 dark:text-white">
                    {testimonial.name}
                  </p>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <p className="text-4xl font-bold text-emerald-600 mb-2">500+</p>
            <p className="text-zinc-600 dark:text-zinc-400">Active Users</p>
          </div>
          <div>
            <p className="text-4xl font-bold text-emerald-600 mb-2">10K+</p>
            <p className="text-zinc-600 dark:text-zinc-400">Returns Filed</p>
          </div>
          <div>
            <p className="text-4xl font-bold text-emerald-600 mb-2">98%</p>
            <p className="text-zinc-600 dark:text-zinc-400">Satisfaction Rate</p>
          </div>
          <div>
            <p className="text-4xl font-bold text-emerald-600 mb-2">24/7</p>
            <p className="text-zinc-600 dark:text-zinc-400">Support Available</p>
          </div>
        </div>
      </Container>
    </section>
  );
}
