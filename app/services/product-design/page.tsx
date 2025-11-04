import { Metadata } from 'next'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Contact from '@/components/Contact'
import FloatingCTA from '@/components/FloatingCTA'
import { CheckCircle, Palette, Layers, Users, Target } from 'lucide-react'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Product Design Services | Yantrik - User-Centered Design Solutions',
  description: 'Professional product design services focusing on user experience, aesthetics, and functionality. Transform your ideas into beautiful, functional products.',
}

export default function ProductDesignPage() {
  const services = [
    {
      icon: <Palette className="w-8 h-8" />,
      title: 'Industrial Design',
      description: 'Aesthetic and functional design for consumer and industrial products'
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: 'User Experience Design',
      description: 'User-centered design approach for optimal product interaction'
    },
    {
      icon: <Layers className="w-8 h-8" />,
      title: 'Design for Manufacturing',
      description: 'Optimized designs for efficient and cost-effective manufacturing'
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: 'Brand Integration',
      description: 'Seamless integration of brand identity into product design'
    }
  ]

  const process = [
    'Research & Analysis',
    'Concept Development',
    'Design Iteration',
    'Prototyping',
    'User Testing',
    'Design Refinement',
    'Final Documentation',
    'Manufacturing Support'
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
                Product Design <span className="gradient-text">Excellence</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                Create products that users love with our comprehensive product design services. 
                We blend aesthetics, functionality, and user experience to deliver exceptional results.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/quote" className="btn-primary">
                  Start Design Project
                </Link>
                <Link href="/contact" className="btn-secondary">
                  Design Consultation
                </Link>
              </div>
            </div>
            <div className="bg-gradient-to-br from-primary-500 to-accent-500 rounded-2xl p-8">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-white">
                <h3 className="text-2xl font-bold mb-6">Design Impact</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span>Products Designed</span>
                    <span className="text-2xl font-bold text-accent-300">300+</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Design Awards</span>
                    <span className="text-2xl font-bold text-accent-300">15+</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>User Satisfaction</span>
                    <span className="text-2xl font-bold text-accent-300">96%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Market Success Rate</span>
                    <span className="text-2xl font-bold text-accent-300">92%</span>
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
              Product Design Services
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive design solutions that bring your product vision to life.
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

      {/* Process Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Design Process
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A systematic approach that ensures exceptional design outcomes.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {process.map((step, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-lg text-center">
                <div className="w-12 h-12 bg-primary-600 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                  {index + 1}
                </div>
                <h3 className="font-semibold text-gray-900">{step}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-primary-600 to-accent-500 text-white">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Create Amazing Products?
          </h2>
          <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
            Let's transform your product ideas into designs that users love and markets embrace.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/quote" className="bg-white text-primary-600 hover:bg-gray-100 font-semibold py-3 px-8 rounded-lg transition-colors">
              Get Design Quote
            </Link>
            <Link href="/services" className="border-2 border-white text-white hover:bg-white hover:text-primary-600 font-semibold py-3 px-8 rounded-lg transition-colors">
              View All Services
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