import { Metadata } from 'next'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Contact from '@/components/Contact'
import FloatingCTA from '@/components/FloatingCTA'
import { CheckCircle, Car, Cog, Shield, Zap } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Automotive Engineering Solutions | Yantrik - Vehicle Development & Manufacturing',
  description: 'Specialized automotive engineering services including vehicle design, component development, testing, and manufacturing solutions for the automotive industry.',
}

export default function AutomotivePage() {
  const services = [
    {
      icon: <Car className="w-8 h-8" />,
      title: 'Vehicle Design & Development',
      description: 'Complete vehicle development from concept to production'
    },
    {
      icon: <Cog className="w-8 h-8" />,
      title: 'Component Engineering',
      description: 'Design and optimization of automotive components'
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: 'Safety & Compliance',
      description: 'Ensuring safety standards and regulatory compliance'
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: 'Electric Vehicle Solutions',
      description: 'EV development and electrification solutions'
    }
  ]

  const expertise = [
    'Powertrain Development',
    'Body & Chassis Design',
    'Interior & Exterior Styling',
    'Safety Systems',
    'Infotainment Systems',
    'ADAS Development',
    'Electric & Hybrid Systems',
    'Autonomous Vehicle Technology'
  ]

  const projects = [
    {
      title: 'Electric Vehicle Battery System',
      client: 'Leading EV Manufacturer',
      challenge: 'Develop efficient battery management system with thermal optimization',
      result: '25% improvement in battery life, 30% cost reduction',
      image: '/api/placeholder/400/300'
    },
    {
      title: 'Autonomous Driving Sensors',
      client: 'Tier-1 Automotive Supplier',
      challenge: 'Design compact sensor housing for ADAS applications',
      result: '40% size reduction, improved weather resistance',
      image: '/api/placeholder/400/300'
    },
    {
      title: 'Lightweight Chassis Components',
      client: 'Premium Car Manufacturer',
      challenge: 'Reduce weight while maintaining structural integrity',
      result: '20% weight reduction, enhanced performance',
      image: '/api/placeholder/400/300'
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
                Automotive Engineering <span className="gradient-text">Innovation</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                Driving the future of mobility with cutting-edge automotive engineering solutions. 
                From traditional vehicles to electric and autonomous systems.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="btn-primary">
                  Explore Solutions
                </button>
                <button className="btn-secondary">
                  View Projects
                </button>
              </div>
            </div>
            <div className="bg-gradient-to-br from-primary-500 to-accent-500 rounded-2xl p-8">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-white">
                <h3 className="text-2xl font-bold mb-6">Automotive Expertise</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span>Projects Completed</span>
                    <span className="text-2xl font-bold text-accent-300">150+</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>OEM Partners</span>
                    <span className="text-2xl font-bold text-accent-300">25+</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Years in Automotive</span>
                    <span className="text-2xl font-bold text-accent-300">15+</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Cost Savings Delivered</span>
                    <span className="text-2xl font-bold text-accent-300">$20M+</span>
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
              Automotive Engineering Services
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive solutions for the evolving automotive industry.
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
              Our Automotive Expertise
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Deep knowledge across all automotive systems and technologies.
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

      {/* Projects Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Featured Automotive Projects
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Real-world solutions that drive automotive innovation.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div key={index} className="bg-gray-50 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
                <div className="h-48 bg-gradient-to-br from-primary-500 to-accent-500"></div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{project.title}</h3>
                  <p className="text-primary-600 font-semibold mb-4">{project.client}</p>
                  <div className="mb-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Challenge:</h4>
                    <p className="text-gray-600 text-sm">{project.challenge}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Result:</h4>
                    <p className="text-accent-600 font-medium text-sm">{project.result}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-primary-600 to-accent-500 text-white">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Accelerate Your Automotive Project?
          </h2>
          <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
            Partner with automotive engineering experts who understand the industry's unique challenges.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-primary-600 hover:bg-gray-100 font-semibold py-3 px-8 rounded-lg transition-colors">
              Start Your Project
            </button>
            <button className="border-2 border-white text-white hover:bg-white hover:text-primary-600 font-semibold py-3 px-8 rounded-lg transition-colors">
              Download Case Studies
            </button>
          </div>
        </div>
      </section>

      <Contact />
      <Footer />
      <FloatingCTA />
    </main>
  )
}