import { Metadata } from 'next'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Contact from '@/components/Contact'
import FloatingCTA from '@/components/FloatingCTA'
import { CheckCircle, Truck, Wrench, Shield, Zap } from 'lucide-react'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Off-Highway Engineering Solutions | Yantrik - Heavy Equipment & Machinery',
  description: 'Specialized engineering solutions for off-highway vehicles and heavy equipment. Design, development, and optimization for construction and mining equipment.',
}

export default function OffHighwayPage() {
  const services = [
    {
      icon: <Truck className="w-8 h-8" />,
      title: 'Vehicle Design',
      description: 'Complete off-highway vehicle design and development'
    },
    {
      icon: <Wrench className="w-8 h-8" />,
      title: 'Component Engineering',
      description: 'Specialized components for harsh operating conditions'
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: 'Durability Testing',
      description: 'Rigorous testing for extreme operating environments'
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: 'Performance Optimization',
      description: 'Enhanced performance for demanding applications'
    }
  ]

  const applications = [
    'Construction Equipment',
    'Mining Machinery',
    'Agricultural Vehicles',
    'Forestry Equipment',
    'Material Handling',
    'Earth Moving Equipment',
    'Specialty Vehicles',
    'Industrial Machinery'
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
                Off-Highway <span className="gradient-text">Engineering</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                Specialized engineering solutions for off-highway vehicles and heavy equipment. 
                Built to withstand the toughest operating conditions and deliver exceptional performance.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/quote" className="btn-primary">
                  Engineering Solutions
                </Link>
                <Link href="/contact" className="btn-secondary">
                  Technical Consultation
                </Link>
              </div>
            </div>
            <div className="bg-gradient-to-br from-primary-500 to-accent-500 rounded-2xl p-8">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-white">
                <h3 className="text-2xl font-bold mb-6">Off-Highway Expertise</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span>Projects Completed</span>
                    <span className="text-2xl font-bold text-accent-300">120+</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Vehicle Types</span>
                    <span className="text-2xl font-bold text-accent-300">25+</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Years Experience</span>
                    <span className="text-2xl font-bold text-accent-300">12+</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Performance Improvement</span>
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
              Off-Highway Engineering Services
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive solutions for heavy-duty vehicle and equipment engineering.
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
              Engineering solutions across diverse off-highway applications.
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
            Ready for Heavy-Duty Engineering?
          </h2>
          <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
            Partner with off-highway engineering specialists who understand extreme operating conditions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/quote" className="bg-white text-primary-600 hover:bg-gray-100 font-semibold py-3 px-8 rounded-lg transition-colors">
              Start Project
            </Link>
            <Link href="/industries/construction-machinery" className="border-2 border-white text-white hover:bg-white hover:text-primary-600 font-semibold py-3 px-8 rounded-lg transition-colors">
              Construction Machinery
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