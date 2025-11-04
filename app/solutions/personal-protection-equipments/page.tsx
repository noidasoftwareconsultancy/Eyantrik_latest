import { Metadata } from 'next'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Contact from '@/components/Contact'
import FloatingCTA from '@/components/FloatingCTA'
import { CheckCircle, Shield, HardHat, Eye, Users } from 'lucide-react'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Personal Protection Equipment | Yantrik - Industrial Safety Solutions',
  description: 'Specialized personal protection equipment for engineering and industrial environments. Custom safety solutions with compliance and certification support.',
}

export default function PersonalProtectionEquipmentsPage() {
  const products = [
    {
      icon: <HardHat className="w-8 h-8" />,
      title: 'Head Protection',
      description: 'Safety helmets and hard hats for industrial environments'
    },
    {
      icon: <Eye className="w-8 h-8" />,
      title: 'Eye & Face Protection',
      description: 'Safety glasses, goggles, and face shields for various hazards'
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: 'Body Protection',
      description: 'Protective clothing, vests, and specialized workwear'
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: 'Respiratory Protection',
      description: 'Masks, respirators, and breathing apparatus for air quality'
    }
  ]

  const features = [
    'OSHA Compliance',
    'CE Certification',
    'Custom Design',
    'Quality Testing',
    'Bulk Ordering',
    'Training Support',
    'Maintenance Services',
    'Replacement Programs'
  ]

  const industries = [
    'Manufacturing',
    'Construction',
    'Chemical Processing',
    'Oil & Gas',
    'Mining',
    'Aerospace',
    'Automotive',
    'Electronics'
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
                Personal Protection <span className="gradient-text">Equipment</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                Comprehensive personal protection equipment solutions designed for engineering 
                and industrial environments with full compliance and certification support.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/quote" className="btn-primary">
                  Get PPE Quote
                </Link>
                <Link href="/contact" className="btn-secondary">
                  Safety Consultation
                </Link>
              </div>
            </div>
            <div className="bg-gradient-to-br from-primary-500 to-accent-500 rounded-2xl p-8">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-white">
                <h3 className="text-2xl font-bold mb-6">Safety Stats</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span>PPE Products</span>
                    <span className="text-2xl font-bold text-accent-300">1000+</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Safety Standards</span>
                    <span className="text-2xl font-bold text-accent-300">25+</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Industries Served</span>
                    <span className="text-2xl font-bold text-accent-300">15+</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Compliance Rate</span>
                    <span className="text-2xl font-bold text-accent-300">100%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              PPE Product Categories
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive protection solutions for all workplace hazards.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.map((product, index) => (
              <div key={index} className="bg-gray-50 rounded-2xl p-8 text-center hover:shadow-lg transition-shadow">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 text-primary-600 rounded-full mb-6">
                  {product.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{product.title}</h3>
                <p className="text-gray-600">{product.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features & Industries */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Key Features</h2>
              <div className="grid md:grid-cols-2 gap-4">
                {features.map((feature, index) => (
                  <div key={index} className="bg-white rounded-xl p-4 shadow-lg">
                    <CheckCircle className="w-5 h-5 text-primary-600 mb-2" />
                    <h3 className="font-semibold text-gray-900">{feature}</h3>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Industries Served</h2>
              <div className="grid md:grid-cols-2 gap-4">
                {industries.map((industry, index) => (
                  <div key={index} className="bg-white rounded-xl p-4 shadow-lg">
                    <Shield className="w-5 h-5 text-accent-600 mb-2" />
                    <h3 className="font-semibold text-gray-900">{industry}</h3>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Safety Standards */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Safety Standards & Compliance
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              All our PPE products meet or exceed international safety standards.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gray-50 rounded-2xl p-8 text-center">
              <div className="text-4xl font-bold text-primary-600 mb-4">OSHA</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">OSHA Compliant</h3>
              <p className="text-gray-600">Meeting all OSHA safety requirements and standards</p>
            </div>
            <div className="bg-gray-50 rounded-2xl p-8 text-center">
              <div className="text-4xl font-bold text-primary-600 mb-4">CE</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">CE Certified</h3>
              <p className="text-gray-600">European conformity marking for safety assurance</p>
            </div>
            <div className="bg-gray-50 rounded-2xl p-8 text-center">
              <div className="text-4xl font-bold text-primary-600 mb-4">ANSI</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">ANSI Standards</h3>
              <p className="text-gray-600">American National Standards Institute compliance</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-primary-600 to-accent-500 text-white">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Protect Your Team Today
          </h2>
          <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
            Ensure workplace safety with our comprehensive PPE solutions and expert guidance.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/quote" className="bg-white text-primary-600 hover:bg-gray-100 font-semibold py-3 px-8 rounded-lg transition-colors">
              Get PPE Quote
            </Link>
            <Link href="/solutions/electronic-catalogues" className="border-2 border-white text-white hover:bg-white hover:text-primary-600 font-semibold py-3 px-8 rounded-lg transition-colors">
              Electronic Catalogues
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