import { Metadata } from 'next'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Contact from '@/components/Contact'
import FloatingCTA from '@/components/FloatingCTA'
import { CheckCircle, Cog, Zap, BarChart3, Settings } from 'lucide-react'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'System Automation Services | Yantrik - Industrial Automation Solutions',
  description: 'Professional system automation services for industrial processes. Increase efficiency, reduce errors, and optimize operations with smart automation.',
}

export default function SystemAutomationPage() {
  const services = [
    {
      icon: <Cog className="w-8 h-8" />,
      title: 'Process Automation',
      description: 'Automate repetitive processes for increased efficiency and consistency'
    },
    {
      icon: <Settings className="w-8 h-8" />,
      title: 'Control Systems',
      description: 'Advanced control systems for precise operation management'
    },
    {
      icon: <BarChart3 className="w-8 h-8" />,
      title: 'Data Integration',
      description: 'Seamless integration with existing systems and databases'
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: 'Smart Monitoring',
      description: 'Real-time monitoring and predictive maintenance capabilities'
    }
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
                System Automation <span className="gradient-text">Solutions</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                Transform your operations with intelligent automation systems that increase 
                efficiency, reduce errors, and optimize performance across your organization.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/quote" className="btn-primary">
                  Automate Your Systems
                </Link>
                <Link href="/contact" className="btn-secondary">
                  Automation Consultation
                </Link>
              </div>
            </div>
            <div className="bg-gradient-to-br from-primary-500 to-accent-500 rounded-2xl p-8">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-white">
                <h3 className="text-2xl font-bold mb-6">Automation Impact</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span>Efficiency Increase</span>
                    <span className="text-2xl font-bold text-accent-300">60%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Error Reduction</span>
                    <span className="text-2xl font-bold text-accent-300">85%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Cost Savings</span>
                    <span className="text-2xl font-bold text-accent-300">40%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>ROI Timeline</span>
                    <span className="text-2xl font-bold text-accent-300">6 Months</span>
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
              Automation Services
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive automation solutions for modern industrial operations.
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
            Ready to Automate Your Operations?
          </h2>
          <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
            Transform your business with intelligent automation solutions that deliver measurable results.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/quote" className="bg-white text-primary-600 hover:bg-gray-100 font-semibold py-3 px-8 rounded-lg transition-colors">
              Start Automation Project
            </Link>
            <Link href="/services/embedded-system" className="border-2 border-white text-white hover:bg-white hover:text-primary-600 font-semibold py-3 px-8 rounded-lg transition-colors">
              Embedded Systems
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