import { Metadata } from 'next'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Contact from '@/components/Contact'
import FloatingCTA from '@/components/FloatingCTA'
import { CheckCircle, Plane, Shield, Award, Zap } from 'lucide-react'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Aerospace Engineering Solutions | Yantrik - Aviation & Space Technology',
  description: 'Specialized aerospace engineering services for aviation and space applications. Precision engineering for critical aerospace components and systems.',
}

export default function AerospacePage() {
  const services = [
    {
      icon: <Plane className="w-8 h-8" />,
      title: 'Aircraft Systems',
      description: 'Design and development of aircraft components and systems'
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: 'Safety & Certification',
      description: 'Compliance with aerospace safety standards and regulations'
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: 'Quality Assurance',
      description: 'Rigorous testing and validation for aerospace applications'
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: 'Advanced Materials',
      description: 'Lightweight, high-strength materials for aerospace use'
    }
  ]

  const expertise = [
    'Structural Components',
    'Propulsion Systems',
    'Avionics Integration',
    'Landing Gear Systems',
    'Cabin Systems',
    'Flight Control Systems',
    'Satellite Components',
    'UAV/Drone Systems'
  ]

  const certifications = [
    'AS9100 Quality Management',
    'NADCAP Accreditation',
    'FAA Compliance',
    'EASA Certification',
    'ISO 9001:2015',
    'ITAR Registration',
    'Aerospace Material Standards',
    'Flight Safety Protocols'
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
                Aerospace Engineering <span className="gradient-text">Excellence</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                Precision engineering solutions for the aerospace industry. From commercial aviation 
                to space exploration, we deliver mission-critical components and systems.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/quote" className="btn-primary">
                  Aerospace Solutions
                </Link>
                <Link href="/contact" className="btn-secondary">
                  Certification Guidance
                </Link>
              </div>
            </div>
            <div className="bg-gradient-to-br from-primary-500 to-accent-500 rounded-2xl p-8">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-white">
                <h3 className="text-2xl font-bold mb-6">Aerospace Expertise</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span>Aerospace Projects</span>
                    <span className="text-2xl font-bold text-accent-300">75+</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Certifications</span>
                    <span className="text-2xl font-bold text-accent-300">8+</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Years Experience</span>
                    <span className="text-2xl font-bold text-accent-300">15+</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Success Rate</span>
                    <span className="text-2xl font-bold text-accent-300">100%</span>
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
              Aerospace Engineering Services
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive solutions for the demanding aerospace industry.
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

      {/* Expertise & Certifications */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Technical Expertise</h2>
              <div className="grid md:grid-cols-2 gap-4">
                {expertise.map((area, index) => (
                  <div key={index} className="bg-white rounded-xl p-4 shadow-lg">
                    <CheckCircle className="w-5 h-5 text-primary-600 mb-2" />
                    <h3 className="font-semibold text-gray-900">{area}</h3>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Certifications & Standards</h2>
              <div className="grid md:grid-cols-2 gap-4">
                {certifications.map((cert, index) => (
                  <div key={index} className="bg-white rounded-xl p-4 shadow-lg">
                    <Award className="w-5 h-5 text-accent-600 mb-2" />
                    <h3 className="font-semibold text-gray-900">{cert}</h3>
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
            Ready for Aerospace Excellence?
          </h2>
          <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
            Partner with aerospace engineering experts who understand the critical nature of your projects.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/quote" className="bg-white text-primary-600 hover:bg-gray-100 font-semibold py-3 px-8 rounded-lg transition-colors">
              Start Aerospace Project
            </Link>
            <Link href="/industries/automotive" className="border-2 border-white text-white hover:bg-white hover:text-primary-600 font-semibold py-3 px-8 rounded-lg transition-colors">
              View Other Industries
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