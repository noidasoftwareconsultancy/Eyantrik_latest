import { Metadata } from 'next'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Contact from '@/components/Contact'
import FloatingCTA from '@/components/FloatingCTA'
import { CheckCircle, Factory, Cog, Shield, BarChart3 } from 'lucide-react'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Industrial Products Engineering | Yantrik - Manufacturing & Industrial Solutions',
  description: 'Engineering solutions for industrial products and manufacturing equipment. Design, optimization, and development for industrial applications.',
}

export default function IndustrialProductsPage() {
  const services = [
    {
      icon: <Factory className="w-8 h-8" />,
      title: 'Industrial Equipment',
      description: 'Design and development of industrial machinery and equipment'
    },
    {
      icon: <Cog className="w-8 h-8" />,
      title: 'Process Optimization',
      description: 'Optimization of industrial processes and workflows'
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: 'Safety Systems',
      description: 'Industrial safety systems and compliance solutions'
    },
    {
      icon: <BarChart3 className="w-8 h-8" />,
      title: 'Performance Analysis',
      description: 'Analysis and improvement of industrial performance metrics'
    }
  ]

  const products = [
    'Manufacturing Equipment',
    'Process Control Systems',
    'Material Handling',
    'Quality Control Systems',
    'Industrial Automation',
    'Safety Equipment',
    'Maintenance Tools',
    'Testing Equipment'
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
                Industrial Products <span className="gradient-text">Engineering</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                Comprehensive engineering solutions for industrial products and manufacturing systems. 
                Optimize efficiency, safety, and performance in industrial environments.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/quote" className="btn-primary">
                  Industrial Solutions
                </Link>
                <Link href="/contact" className="btn-secondary">
                  Engineering Consultation
                </Link>
              </div>
            </div>
            <div className="bg-gradient-to-br from-primary-500 to-accent-500 rounded-2xl p-8">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-white">
                <h3 className="text-2xl font-bold mb-6">Industrial Impact</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span>Industrial Projects</span>
                    <span className="text-2xl font-bold text-accent-300">150+</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Efficiency Improvement</span>
                    <span className="text-2xl font-bold text-accent-300">45%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Safety Enhancement</span>
                    <span className="text-2xl font-bold text-accent-300">60%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Cost Reduction</span>
                    <span className="text-2xl font-bold text-accent-300">30%</span>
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
              Industrial Engineering Services
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Complete solutions for industrial product development and optimization.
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

      {/* Products Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Industrial Product Categories
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Engineering expertise across all industrial product categories.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-lg text-center">
                <CheckCircle className="w-8 h-8 text-primary-600 mx-auto mb-4" />
                <h3 className="font-semibold text-gray-900">{product}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-primary-600 to-accent-500 text-white">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Optimize Your Industrial Operations
          </h2>
          <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
            Partner with industrial engineering experts to enhance efficiency, safety, and performance.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/quote" className="bg-white text-primary-600 hover:bg-gray-100 font-semibold py-3 px-8 rounded-lg transition-colors">
              Start Industrial Project
            </Link>
            <Link href="/industries/manufacturing-sector" className="border-2 border-white text-white hover:bg-white hover:text-primary-600 font-semibold py-3 px-8 rounded-lg transition-colors">
              Manufacturing Solutions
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