import { Metadata } from 'next'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Contact from '@/components/Contact'
import FloatingCTA from '@/components/FloatingCTA'
import { CheckCircle, TrendingUp, Target, BarChart3, Zap } from 'lucide-react'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Product Optimization Services | Yantrik - Performance Enhancement Solutions',
  description: 'Professional product optimization services to enhance performance, reduce costs, and improve efficiency. Maximize your product potential.',
}

export default function ProductOptimizationPage() {
  const services = [
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: 'Performance Enhancement',
      description: 'Improve product functionality and operational efficiency'
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: 'Cost Optimization',
      description: 'Reduce manufacturing and operational costs without compromising quality'
    },
    {
      icon: <BarChart3 className="w-8 h-8" />,
      title: 'Process Improvement',
      description: 'Streamline manufacturing and assembly processes'
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: 'Energy Efficiency',
      description: 'Optimize power consumption and environmental impact'
    }
  ]

  const benefits = [
    { metric: '25%', description: 'Average Performance Improvement' },
    { metric: '30%', description: 'Cost Reduction Achieved' },
    { metric: '40%', description: 'Faster Time-to-Market' },
    { metric: '95%', description: 'Client Satisfaction Rate' }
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
                Product Optimization <span className="gradient-text">Excellence</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                Maximize your product's potential with our comprehensive optimization services. 
                Enhance performance, reduce costs, and improve market competitiveness.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/quote" className="btn-primary">
                  Start Optimization
                </Link>
                <Link href="/contact" className="btn-secondary">
                  Free Assessment
                </Link>
              </div>
            </div>
            <div className="bg-gradient-to-br from-primary-500 to-accent-500 rounded-2xl p-8">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-white">
                <h3 className="text-2xl font-bold mb-6">Optimization Results</h3>
                <div className="grid grid-cols-2 gap-4">
                  {benefits.map((benefit, index) => (
                    <div key={index} className="text-center">
                      <div className="text-2xl font-bold text-accent-300 mb-2">{benefit.metric}</div>
                      <div className="text-sm text-primary-100">{benefit.description}</div>
                    </div>
                  ))}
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
              Optimization Services
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive solutions to enhance every aspect of your product.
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

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-primary-600 to-accent-500 text-white">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Optimize Your Product?
          </h2>
          <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
            Unlock your product's full potential with our proven optimization strategies.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/quote" className="bg-white text-primary-600 hover:bg-gray-100 font-semibold py-3 px-8 rounded-lg transition-colors">
              Get Optimization Quote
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