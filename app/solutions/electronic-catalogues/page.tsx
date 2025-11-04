import { Metadata } from 'next'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Contact from '@/components/Contact'
import FloatingCTA from '@/components/FloatingCTA'
import { CheckCircle, Database, Search, Download, Zap } from 'lucide-react'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Electronic Catalogues | Yantrik - Digital Component Database Solutions',
  description: 'Comprehensive electronic catalogues for engineering components. Digital databases with specifications, compatibility, and procurement support.',
}

export default function ElectronicCataloguesPage() {
  const features = [
    {
      icon: <Database className="w-8 h-8" />,
      title: 'Component Database',
      description: 'Extensive database of electronic and mechanical components'
    },
    {
      icon: <Search className="w-8 h-8" />,
      title: 'Advanced Search',
      description: 'Powerful search and filtering capabilities for quick component discovery'
    },
    {
      icon: <Download className="w-8 h-8" />,
      title: 'Technical Specs',
      description: 'Detailed specifications, datasheets, and technical documentation'
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: 'Compatibility Check',
      description: 'Automated compatibility verification and alternative suggestions'
    }
  ]

  const benefits = [
    'Faster Component Selection',
    'Reduced Design Time',
    'Cost Optimization',
    'Supplier Integration',
    'Inventory Management',
    'Compliance Tracking',
    'Version Control',
    'Procurement Support'
  ]

  const categories = [
    'Electronic Components',
    'Mechanical Parts',
    'Sensors & Actuators',
    'Connectors & Cables',
    'Power Components',
    'Control Systems',
    'Safety Equipment',
    'Test Equipment'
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
                Electronic <span className="gradient-text">Catalogues</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                Comprehensive digital catalogues for engineering components with advanced search, 
                detailed specifications, and integrated procurement support.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/quote" className="btn-primary">
                  Access Catalogue
                </Link>
                <Link href="/contact" className="btn-secondary">
                  Request Demo
                </Link>
              </div>
            </div>
            <div className="bg-gradient-to-br from-primary-500 to-accent-500 rounded-2xl p-8">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-white">
                <h3 className="text-2xl font-bold mb-6">Catalogue Stats</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span>Components Listed</span>
                    <span className="text-2xl font-bold text-accent-300">100K+</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Categories</span>
                    <span className="text-2xl font-bold text-accent-300">50+</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Suppliers</span>
                    <span className="text-2xl font-bold text-accent-300">500+</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Daily Updates</span>
                    <span className="text-2xl font-bold text-accent-300">1000+</span>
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
              Catalogue Features
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Advanced features designed for engineering professionals.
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

      {/* Categories & Benefits */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Component Categories</h2>
              <div className="grid md:grid-cols-2 gap-4">
                {categories.map((category, index) => (
                  <div key={index} className="bg-white rounded-xl p-4 shadow-lg">
                    <Database className="w-5 h-5 text-primary-600 mb-2" />
                    <h3 className="font-semibold text-gray-900">{category}</h3>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Key Benefits</h2>
              <div className="grid md:grid-cols-2 gap-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="bg-white rounded-xl p-4 shadow-lg">
                    <CheckCircle className="w-5 h-5 text-accent-600 mb-2" />
                    <h3 className="font-semibold text-gray-900">{benefit}</h3>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-primary-600 to-accent-500 text-white">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Streamline Component Selection?
          </h2>
          <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
            Access our comprehensive electronic catalogues and accelerate your engineering projects.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/quote" className="bg-white text-primary-600 hover:bg-gray-100 font-semibold py-3 px-8 rounded-lg transition-colors">
              Get Access Now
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