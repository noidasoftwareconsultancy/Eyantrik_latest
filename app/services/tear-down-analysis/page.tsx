import { Metadata } from 'next'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Contact from '@/components/Contact'
import FloatingCTA from '@/components/FloatingCTA'
import { CheckCircle, Search, BarChart3, Target, Wrench } from 'lucide-react'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Tear-Down Analysis Services | Yantrik - Product Reverse Engineering',
  description: 'Professional tear-down analysis services for competitive intelligence, cost analysis, and product improvement. Detailed reverse engineering solutions.',
}

export default function TearDownAnalysisPage() {
  const services = [
    {
      icon: <Search className="w-8 h-8" />,
      title: 'Competitive Analysis',
      description: 'Detailed analysis of competitor products and technologies'
    },
    {
      icon: <BarChart3 className="w-8 h-8" />,
      title: 'Cost Breakdown',
      description: 'Comprehensive cost analysis of materials and manufacturing'
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: 'Design Insights',
      description: 'Understanding design decisions and engineering choices'
    },
    {
      icon: <Wrench className="w-8 h-8" />,
      title: 'Improvement Opportunities',
      description: 'Identify areas for product enhancement and optimization'
    }
  ]

  const benefits = [
    'Competitive Intelligence',
    'Cost Benchmarking',
    'Technology Assessment',
    'Design Validation',
    'Material Analysis',
    'Manufacturing Process Study',
    'Quality Evaluation',
    'Innovation Opportunities'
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
                Tear-Down Analysis <span className="gradient-text">Expertise</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                Comprehensive product tear-down analysis for competitive intelligence, 
                cost optimization, and design improvement insights.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/quote" className="btn-primary">
                  Request Analysis
                </Link>
                <Link href="/contact" className="btn-secondary">
                  Discuss Project
                </Link>
              </div>
            </div>
            <div className="bg-gradient-to-br from-primary-500 to-accent-500 rounded-2xl p-8">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-white">
                <h3 className="text-2xl font-bold mb-6">Analysis Capabilities</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span>Products Analyzed</span>
                    <span className="text-2xl font-bold text-accent-300">300+</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Industries Covered</span>
                    <span className="text-2xl font-bold text-accent-300">12+</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Analysis Accuracy</span>
                    <span className="text-2xl font-bold text-accent-300">95%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Turnaround Time</span>
                    <span className="text-2xl font-bold text-accent-300">5-10 Days</span>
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
              Tear-Down Analysis Services
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive analysis services to understand products inside and out.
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

      {/* Benefits Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Analysis Benefits
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Gain valuable insights for strategic decision making.
            </p>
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
            Ready for Product Analysis?
          </h2>
          <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
            Get detailed insights into any product with our comprehensive tear-down analysis services.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/quote" className="bg-white text-primary-600 hover:bg-gray-100 font-semibold py-3 px-8 rounded-lg transition-colors">
              Request Analysis
            </Link>
            <Link href="/services/value-engineering" className="border-2 border-white text-white hover:bg-white hover:text-primary-600 font-semibold py-3 px-8 rounded-lg transition-colors">
              Value Engineering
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