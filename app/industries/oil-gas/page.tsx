import { Metadata } from 'next'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Contact from '@/components/Contact'
import FloatingCTA from '@/components/FloatingCTA'
import { CheckCircle, Droplets, Shield, Wrench, BarChart3 } from 'lucide-react'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Oil & Gas Engineering Solutions | Yantrik - Petroleum Industry Engineering',
  description: 'Specialized engineering solutions for oil and gas industry. Equipment design, safety systems, and process optimization for petroleum operations.',
}

export default function OilGasPage() {
  const services = [
    {
      icon: <Droplets className="w-8 h-8" />,
      title: 'Process Engineering',
      description: 'Design and optimization of oil and gas processing systems'
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: 'Safety Systems',
      description: 'Advanced safety and environmental protection systems'
    },
    {
      icon: <Wrench className="w-8 h-8" />,
      title: 'Equipment Design',
      description: 'Specialized equipment for harsh petroleum environments'
    },
    {
      icon: <BarChart3 className="w-8 h-8" />,
      title: 'Performance Optimization',
      description: 'Efficiency improvements and cost optimization solutions'
    }
  ]

  const applications = [
    'Upstream Operations',
    'Downstream Processing',
    'Pipeline Systems',
    'Refinery Equipment',
    'Offshore Platforms',
    'Storage Systems',
    'Safety Equipment',
    'Environmental Systems'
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
                Oil & Gas <span className="gradient-text">Engineering</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                Specialized engineering solutions for the oil and gas industry. 
                Safety-critical systems, process optimization, and equipment design for petroleum operations.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/quote" className="btn-primary">
                  Petroleum Solutions
                </Link>
                <Link href="/contact" className="btn-secondary">
                  Safety Consultation
                </Link>
              </div>
            </div>
            <div className="bg-gradient-to-br from-primary-500 to-accent-500 rounded-2xl p-8">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-white">
                <h3 className="text-2xl font-bold mb-6">Oil & Gas Expertise</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span>O&G Projects</span>
                    <span className="text-2xl font-bold text-accent-300">65+</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Safety Record</span>
                    <span className="text-2xl font-bold text-accent-300">100%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Efficiency Gains</span>
                    <span className="text-2xl font-bold text-accent-300">25%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Years Experience</span>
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
              Oil & Gas Engineering Services
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive solutions for petroleum industry challenges.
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
              Engineering solutions across the entire oil and gas value chain.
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
            Enhance Your Petroleum Operations
          </h2>
          <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
            Partner with oil and gas engineering experts who prioritize safety and efficiency.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/quote" className="bg-white text-primary-600 hover:bg-gray-100 font-semibold py-3 px-8 rounded-lg transition-colors">
              Start O&G Project
            </Link>
            <Link href="/industries/energy" className="border-2 border-white text-white hover:bg-white hover:text-primary-600 font-semibold py-3 px-8 rounded-lg transition-colors">
              Energy Solutions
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