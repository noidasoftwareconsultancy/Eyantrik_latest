import { Metadata } from 'next'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Contact from '@/components/Contact'
import FloatingCTA from '@/components/FloatingCTA'
import { CheckCircle, Calculator, BarChart3, TrendingDown, Target } from 'lucide-react'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Manufacturing Cost Estimator | Yantrik - Accurate Cost Prediction Tool',
  description: 'Advanced manufacturing cost estimation tool for accurate budgeting and pricing. Reduce estimation errors and improve profitability.',
}

export default function ManufacturingCostEstimatorPage() {
  const features = [
    {
      icon: <Calculator className="w-8 h-8" />,
      title: 'Accurate Calculations',
      description: 'Precise cost calculations based on real manufacturing data'
    },
    {
      icon: <BarChart3 className="w-8 h-8" />,
      title: 'Detailed Breakdown',
      description: 'Complete cost analysis including materials, labor, and overhead'
    },
    {
      icon: <TrendingDown className="w-8 h-8" />,
      title: 'Cost Optimization',
      description: 'Identify opportunities to reduce manufacturing costs'
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: 'Scenario Analysis',
      description: 'Compare different manufacturing approaches and volumes'
    }
  ]

  const benefits = [
    '95% Estimation Accuracy',
    '50% Faster Quote Generation',
    '30% Cost Reduction Opportunities',
    'Real-time Market Pricing',
    'Multi-material Support',
    'Volume-based Pricing',
    'Supplier Integration',
    'Historical Data Analysis'
  ]

  return (
    <main className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-br from-primary-50 via-white to-accent-50">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Manufacturing Cost <span className="gradient-text">Estimator</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                Advanced cost estimation tool that provides accurate manufacturing cost predictions 
                for better budgeting, pricing, and profitability analysis.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/quote" className="btn-primary">
                  Try Cost Estimator
                </Link>
                <Link href="/contact" className="btn-secondary">
                  Request Demo
                </Link>
              </div>
            </div>
            <div className="bg-gradient-to-br from-primary-500 to-accent-500 rounded-2xl p-8">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-white">
                <h3 className="text-2xl font-bold mb-6">Tool Performance</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span>Estimation Accuracy</span>
                    <span className="text-2xl font-bold text-accent-300">95%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Time Savings</span>
                    <span className="text-2xl font-bold text-accent-300">50%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Cost Reductions Found</span>
                    <span className="text-2xl font-bold text-accent-300">30%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Active Users</span>
                    <span className="text-2xl font-bold text-accent-300">500+</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Key Features
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive cost estimation capabilities for manufacturing excellence.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-gray-50 rounded-2xl p-8 text-center hover:shadow-lg transition-shadow">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 text-primary-600 rounded-full mb-6">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose Our Cost Estimator?
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-lg text-center">
                <CheckCircle className="w-8 h-8 text-primary-600 mx-auto mb-4" />
                <h3 className="font-semibold text-gray-900">{benefit}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-primary-600 to-accent-500 text-white">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Optimize Your Manufacturing Costs?
          </h2>
          <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
            Start using our advanced cost estimator today and make more informed manufacturing decisions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/quote" className="bg-white text-primary-600 hover:bg-gray-100 font-semibold py-3 px-8 rounded-lg transition-colors">
              Get Started Now
            </Link>
            <Link href="/solutions" className="border-2 border-white text-white hover:bg-white hover:text-primary-600 font-semibold py-3 px-8 rounded-lg transition-colors">
              View All Solutions
            </Link>
          </div>
        </div>
      </section>

      <Contact />
      <Footer />
      <FloatingCTA />
    </main>
  )
}