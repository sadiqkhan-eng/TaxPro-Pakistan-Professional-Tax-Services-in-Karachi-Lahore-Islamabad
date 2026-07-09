import Container from '@/components/ui/Container';
import Card from '@/components/ui/Card';
import Link from 'next/link';

export default function BlogPage() {
  const posts = [
    {
      title: 'Complete Guide to Income Tax Filing in Pakistan FY 2024-25',
      excerpt: 'Everything you need to know about filing your income tax return in Pakistan for the fiscal year 2024-25, including new tax slabs, deadlines, and exemptions.',
      date: 'May 1, 2026',
      category: 'Income Tax',
      slug: 'income-tax-guide-pakistan-2024-25',
      image: '📊',
      readTime: '8 min read',
    },
    {
      title: 'Sales Tax Registration Process in Karachi: Step-by-Step Guide',
      excerpt: 'Learn how to register for sales tax in Karachi, required documents, FBR portal navigation, and common mistakes to avoid during STRN registration.',
      date: 'April 28, 2026',
      category: 'Sales Tax',
      slug: 'sales-tax-registration-karachi',
      image: '🏪',
      readTime: '6 min read',
    },
    {
      title: 'Tax Deductions Every Pakistani Business Should Know',
      excerpt: 'Maximize your tax savings with these legal deductions available to businesses in Pakistan. From depreciation to employee benefits.',
      date: 'April 25, 2026',
      category: 'Business Tax',
      slug: 'tax-deductions-pakistan-business',
      image: '💰',
      readTime: '10 min read',
    },
    {
      title: 'FBR E-Filing Portal: Complete Tutorial for Beginners',
      excerpt: 'Master the FBR IRIS portal with our comprehensive guide. Learn how to file returns online, track refunds, and avoid common errors.',
      date: 'April 20, 2026',
      category: 'Tax Filing',
      slug: 'fbr-e-filing-tutorial',
      image: '💻',
      readTime: '7 min read',
    },
    {
      title: 'Corporate Tax Planning Strategies for Lahore Businesses',
      excerpt: 'Strategic tax planning tips for corporations in Lahore. Learn about advance tax, minimum tax, and how to optimize your tax liability legally.',
      date: 'April 15, 2026',
      category: 'Corporate Tax',
      slug: 'corporate-tax-planning-lahore',
      image: '🏢',
      readTime: '12 min read',
    },
    {
      title: 'Freelancers Tax Guide: How to File Income Tax in Pakistan',
      excerpt: 'Complete tax guide for freelancers and remote workers in Pakistan. Understand your tax obligations, exemptions, and how to file correctly.',
      date: 'April 10, 2026',
      category: 'Freelance Tax',
      slug: 'freelancer-tax-guide-pakistan',
      image: '👨‍💻',
      readTime: '9 min read',
    },
  ];

  const categories = [
    'All Posts',
    'Income Tax',
    'Sales Tax',
    'Corporate Tax',
    'Business Tax',
    'Tax Filing',
    'Freelance Tax',
  ];

  return (
    <div className="py-12 bg-white dark:bg-zinc-950">
      <Container>
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-zinc-900 dark:text-white mb-4">
            Tax Insights & Updates
          </h1>
          <p className="text-xl text-zinc-600 dark:text-zinc-400 max-w-3xl mx-auto">
            Expert advice, guides, and latest updates on Pakistan tax laws.
            Stay informed about FBR regulations, deadlines, and tax-saving strategies.
          </p>
        </div>

        <div className="flex flex-wrap gap-3 justify-center mb-12">
          {categories.map((category, index) => (
            <button
              key={index}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                index === 0
                  ? 'bg-emerald-600 text-white'
                  : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {posts.map((post, index) => (
            <Link key={index} href={`/blog/${post.slug}`}>
              <Card hover className="h-full flex flex-col">
                <div className="text-6xl mb-4">{post.image}</div>
                <div className="flex items-center gap-3 mb-3">
                  <span className="px-3 py-1 bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 text-xs font-medium rounded-full">
                    {post.category}
                  </span>
                  <span className="text-xs text-zinc-500 dark:text-zinc-400">
                    {post.readTime}
                  </span>
                </div>
                <h3 className="text-xl font-semibold text-zinc-900 dark:text-white mb-2 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                  {post.title}
                </h3>
                <p className="text-zinc-600 dark:text-zinc-400 mb-4 flex-1">
                  {post.excerpt}
                </p>
                <div className="flex items-center justify-between pt-4 border-t border-zinc-200 dark:border-zinc-800">
                  <span className="text-sm text-zinc-500 dark:text-zinc-400">
                    {post.date}
                  </span>
                  <span className="text-emerald-600 dark:text-emerald-400 text-sm font-medium">
                    Read more →
                  </span>
                </div>
              </Card>
            </Link>
          ))}
        </div>

        <Card className="bg-gradient-to-br from-emerald-50 to-blue-50 dark:from-emerald-950 dark:to-blue-950 border-emerald-200 dark:border-emerald-800">
          <div className="text-center py-8">
            <h2 className="text-2xl font-bold text-zinc-900 dark:text-white mb-4">
              Subscribe to Our Newsletter
            </h2>
            <p className="text-zinc-600 dark:text-zinc-400 mb-6 max-w-2xl mx-auto">
              Get the latest tax updates, filing deadlines, and expert tips delivered to your inbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 border border-zinc-300 dark:border-zinc-700 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent dark:bg-zinc-800 dark:text-white"
              />
              <button className="px-6 py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors font-semibold">
                Subscribe
              </button>
            </div>
          </div>
        </Card>
      </Container>
    </div>
  );
}
