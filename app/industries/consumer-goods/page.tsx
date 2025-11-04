import { Metadata } from 'next'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Contact from '@/components/Contact'
import FloatingCTA from '@/components/FloatingCTA'
import { CheckCircle, Package, Users, Smartphone, Home } from 'lucide-react'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Consumer Goods Engineering | Yantrik - Product Development Solutions',
  description: 'Engineering solutions for consumer goods and products. Design, development, and manufacturing support for consumer-focused products.',
}

export default function ConsumerGoodsPage() {
  const services = [
    {
      icon: <Package className="w-8 h-8" />,
      title: 'Product Design',
      description: 'User-centered design for consumer products and experiences'
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: 'Market Research',
      description: 'Consumer insights and market analysis for product development'
    },
    {
      icon: <Smartphone className="w-8 h-8" />,
      title: 'Smart Products',
      description: 'IoT integration and smart features for modern consumers'
    },
    {
      icon: <Home className="w-8 h-8" />,
      title: 'Home Appliances',
      description: 'Engineering solutions for household and kitchen appliances'
    }
  ]

  const categories = [
    'Electronics & Gadgets',
    'Home Appliances',
    'Personal Care Products',
    'Sports & Recreation',
    'Kitchen & Dining',
    'Furniture & Decor',
    'Toys & Games',
    'Fashion Accessories'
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
                Consumer Goods <span className="gradient-text">Engineering</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                Innovative engineering solutions for consumer products that delight users 
                and succeed in competitive markets. From concept to shelf.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/quote" className="btn-primary">
                  Product Development
                </Link>
                <Link href="/contact" className="btn-secondary">
                  Market Consultation
                </Link>
              </div>
            </div>
            <div className="bg-gradient-to-br from-primary-500 to-accent-500 rounded-2xl p-8">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-white">
                <h3 className="text-2xl font-bold mb-6">Consumer Success</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span>Products Launched</span>
                    <span className="text-2xl font-bold text-accent-300">200+</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Market Success Rate</span>
                    <span className="text-2xl font-bold text-accent-300">85%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>User Satisfaction</span>
                    <span className="text-2xl font-bold text-accent-300">92%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Time to Market</span>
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
              Consumer Goods Services
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive solutions for consumer product development and market success.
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

      {/* Categories Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Product Categories
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Engineering expertise across diverse consumer product categories.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((category, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-lg text-center">
                <CheckCircle className="w-8 h-8 text-primary-600 mx-auto mb-4" />
                <h3 className="font-semibold text-gray-900">{category}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-primary-600 to-accent-500 text-white">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Launch Your Consumer Product?
          </h2>
          <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
            Partner with consumer goods engineering experts who understand market dynamics and user needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/quote" className="bg-white text-primary-600 hover:bg-gray-100 font-semibold py-3 px-8 rounded-lg transition-colors">
              Start Product Development
            </Link>
            <Link href="/industries/medical-devices" className="border-2 border-white text-white hover:bg-white hover:text-primary-600 font-semibold py-3 px-8 rounded-lg transition-colors">
              Medical Devices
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