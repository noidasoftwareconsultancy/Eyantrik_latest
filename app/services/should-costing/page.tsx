import { Metadata } from 'next'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Contact from '@/components/Contact'
import FloatingCTA from '@/components/FloatingCTA'
import { CheckCircle, Calculator, TrendingDown, Target, BarChart3 } from 'lucide-react'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Should Costing Services | Yantrik - Cost Modeling & Analysis',
  description: 'Professional should costing services for accurate cost modeling, supplier negotiations, and cost optimization. Data-driven cost analysis solutions.',
}

export default function ShouldCostingPage() {
  const services = [
    {
      icon: <Calculator className="w-8 h-8" />,
      title: 'Cost Modeling',
      description: 'Detailed cost models based on materials, labor, and overhead'
    },
    {
      icon: <TrendingDown className="w-8 h-8" />,
      title: 'Cost Optimization',
      description: 'Identify opportunities to reduce costs without compromising quality'
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: 'Supplier Negotiation',
      description: 'Data-driven insights for effective supplier negotiations'
    },
    {
      icon: <BarChart3 className="w-8 h-8" />,
      title: 'Market Analysis',
      description: 'Benchmark costs against market standards and competitors'
    }
  ]

  const applications = [
    'Procurement Strategy',
    'Supplier Negotiations',
    'Cost Benchmarking',
    'Budget Planning',
    'Make vs Buy Decisions',
    'Contract Negotiations',
    'Cost Reduction Programs',
    'Investment Analysis'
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
                Should Costing <span className="gradient-text">Solutions</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                Accurate cost modeling and analysis services to optimize procurement, 
                negotiate better deals, and make informed business decisions.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/quote" className="btn-primary">
                  Get Cost Analysis
                </Link>
                <Link href="/contact" className="btn-secondary">
                  Discuss Requirements
                </Link>
              </div>
            </div>
            <div className="bg-gradient-to-br from-primary-500 to-accent-500 rounded-2xl p-8">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-white">
                <h3 className="text-2xl font-bold mb-6">Costing Expertise</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span>Cost Models Created</span>
                    <span className="text-2xl font-bold text-accent-300">500+</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Average Savings</span>
                    <span className="text-2xl font-bold text-accent-300">20%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Accuracy Rate</span>
                    <span className="text-2xl font-bold text-accent-300">95%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Industries Served</span>
                    <span className="text-2xl font-bold text-accent-300">15+</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Should Costing Services
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive cost analysis and modeling solutions for informed decision making.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <div key={index} className="bg-gray-50 rounded-2xl p-8 text-center hover:shadow-lg transition-shadow">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 text-primary-600 rounded-full mb-6">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{service.title}</h3>
                <p className="text-gray-600">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Applications Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Applications
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Strategic applications of should costing across business functions.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {applications.map((application, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-lg text-center">
                <CheckCircle className="w-8 h-8 text-primary-600 mx-auto mb-4" />
                <h3 className="font-semibold text-gray-900">{application}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-primary-600 to-accent-500 text-white">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Optimize Your Costs?
          </h2>
          <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
            Get accurate cost models and insights to make better procurement and business decisions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/quote" className="bg-white text-primary-600 hover:bg-gray-100 font-semibold py-3 px-8 rounded-lg transition-colors">
              Start Cost Analysis
            </Link>
            <Link href="/services/tear-down-analysis" className="border-2 border-white text-white hover:bg-white hover:text-primary-600 font-semibold py-3 px-8 rounded-lg transition-colors">
              Tear-Down Analysis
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