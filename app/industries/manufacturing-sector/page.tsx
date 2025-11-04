import { Metadata } from 'next'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Contact from '@/components/Contact'
import FloatingCTA from '@/components/FloatingCTA'
import { CheckCircle, Factory, Cog, BarChart3, Zap } from 'lucide-react'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Manufacturing Engineering Solutions | Yantrik - Industrial Manufacturing',
  description: 'Specialized manufacturing engineering services including process optimization, automation, quality control, and production efficiency solutions.',
}

export default function ManufacturingSectorPage() {
  const services = [
    {
      icon: <Factory className="w-8 h-8" />,
      title: 'Process Optimization',
      description: 'Streamline manufacturing processes for maximum efficiency'
    },
    {
      icon: <Cog className="w-8 h-8" />,
      title: 'Production Automation',
      description: 'Automated systems for consistent, high-quality production'
    },
    {
      icon: <BarChart3 className="w-8 h-8" />,
      title: 'Quality Control',
      description: 'Advanced quality management and inspection systems'
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: 'Lean Manufacturing',
      description: 'Implement lean principles to eliminate waste and improve flow'
    }
  ]

  const expertise = [
    'Production Line Design',
    'Assembly Automation',
    'Quality Management Systems',
    'Lean Manufacturing',
    'Six Sigma Implementation',
    'Supply Chain Optimization',
    'Predictive Maintenance',
    'Digital Manufacturing'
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
                Manufacturing <span className="gradient-text">Excellence</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                Transform your manufacturing operations with advanced engineering solutions. 
                Optimize processes, improve quality, and increase productivity across your production lines.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/quote" className="btn-primary">
                  Optimize Manufacturing
                </Link>
                <Link href="/contact" className="btn-secondary">
                  Process Assessment
                </Link>
              </div>
            </div>
            <div className="bg-gradient-to-br from-primary-500 to-accent-500 rounded-2xl p-8">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-white">
                <h3 className="text-2xl font-bold mb-6">Manufacturing Impact</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span>Manufacturing Projects</span>
                    <span className="text-2xl font-bold text-accent-300">200+</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Efficiency Improvement</span>
                    <span className="text-2xl font-bold text-accent-300">45%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Quality Enhancement</span>
                    <span className="text-2xl font-bold text-accent-300">60%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Cost Reduction</span>
                    <span className="text-2xl font-bold text-accent-300">35%</span>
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
              Manufacturing Engineering Services
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive solutions for modern manufacturing challenges.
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

      {/* Expertise Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Manufacturing Expertise
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Deep knowledge across all aspects of modern manufacturing.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {expertise.map((area, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-lg">
                <CheckCircle className="w-6 h-6 text-primary-600 mb-4" />
                <h3 className="font-semibold text-gray-900">{area}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-primary-600 to-accent-500 text-white">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Transform Your Manufacturing?
          </h2>
          <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
            Partner with manufacturing engineering experts who understand your production challenges.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/quote" className="bg-white text-primary-600 hover:bg-gray-100 font-semibold py-3 px-8 rounded-lg transition-colors">
              Start Manufacturing Project
            </Link>
            <Link href="/industries/automotive" className="border-2 border-white text-white hover:bg-white hover:text-primary-600 font-semibold py-3 px-8 rounded-lg transition-colors">
              Automotive Solutions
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