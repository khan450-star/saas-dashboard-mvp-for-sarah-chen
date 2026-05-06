import Link from 'next/link'
import Button from '@/components/Button'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50">
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
        <div className="text-center">
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">
            Build Better Products with
            <span className="text-primary-600"> Data-Driven Insights</span>
          </h1>
          <p className="mt-6 text-lg leading-8 text-gray-600 max-w-2xl mx-auto">
            Transform your business with our powerful analytics dashboard. Make informed decisions, 
            track key metrics, and grow your revenue with actionable insights.
          </p>
          <div className="mt-10 flex items-center justify-center gap-x-6">
            <Link href="/auth/signup">
              <Button size="lg">
                Get Started Free
              </Button>
            </Link>
            <Link href="/auth/signin">
              <Button variant="outline" size="lg">
                Sign In
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900">
              Everything you need to succeed
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Powerful features designed to help you make better business decisions
            </p>
          </div>

          <div className="mt-20 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: 'Real-time Analytics',
                description: 'Monitor your key metrics in real-time with beautiful, interactive dashboards.',
              },
              {
                title: 'Custom Reports',
                description: 'Generate detailed reports tailored to your business needs and export them easily.',
              },
              {
                title: 'Team Collaboration',
                description: 'Share insights with your team and collaborate on data-driven decisions.',
              },
              {
                title: 'Data Security',
                description: 'Enterprise-grade security to keep your sensitive data protected.',
              },
              {
                title: 'API Integration',
                description: 'Connect with your existing tools through our robust API.',
              },
              {
                title: '24/7 Support',
                description: 'Get help when you need it with our dedicated support team.',
              },
            ].map((feature) => (
              <div key={feature.title} className="text-center">
                <div className="mx-auto h-12 w-12 bg-primary-100 rounded-lg flex items-center justify-center">
                  <div className="h-6 w-6 bg-primary-600 rounded"></div>
                </div>
                <h3 className="mt-4 text-lg font-medium text-gray-900">{feature.title}</h3>
                <p className="mt-2 text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-primary-600">
        <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-white">
              Ready to transform your business?
            </h2>
            <p className="mt-4 text-xl text-primary-100">
              Join thousands of companies using our platform to make better decisions.
            </p>
            <div className="mt-8">
              <Link href="/auth/signup">
                <Button variant="outline" size="lg" className="bg-white text-primary-600 hover:bg-gray-50">
                  Start Your Free Trial
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}