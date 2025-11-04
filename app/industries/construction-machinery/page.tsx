import { Metadata } from 'next'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Contact from '@/components/Contact'
import FloatingCTA from '@/components/FloatingCTA'
import { CheckCircle, Building, Wrench, Shield, Cog } from 'lucide-react'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Construction Machinery Engineering | Yantrik - Heavy Equipment Solutions',
  description: 'Specialized engineering solutions for construction machinery and equipment. Design, optimization, and manufacturing support for construction industry.',
}

export default function ConstructionMachineryPage() {
  const services = [
    {
      icon: <Building className="w-8 h-8" />,
      title: 'Machinery Design',
      description: 'Complete construction equipment design and development'
    },
    {
      icon: <Cog className="w-8 h-8" />,
      title: 'Hydraulic Systems',
      description: 'Advanced hydraulic system design and optimization'
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: 'Safety Systems',
      description: 'Comprehensive safety features and operator protection'
    },
    {
      icon: <Wrench className="w-8 h-8" />,
      title: 'Maintenance Solutions',
      description: 'Predictive maintenance and service optimization'
    }
  ]

  const equipment = [
    'Excavators',
    'Bulldozers',
    'Cranes',
    'Loaders',
    'Graders',
    'Compactors',
    'Concrete Mixers',
    'Drilling Equipment'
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
                Construction Machinery <span className="gradient-text">Engineering</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                Advanced engineering solutions for construction machinery and heavy equipment. 
                Optimize performance, safety, and efficiency for demanding construction applications.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/quote" className="btn-primary">
                  Machinery Solutions
                </Link>
                <Link href="/contact" className="btn-secondary">
                  Engineering Consultation
                </Link>
              </div>
            </div>
            <div className="bg-gradient-to-br from-primary-500 to-accent-500 rounded-2xl p-8">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-white">
                <h3 className="text-2xl font-bold mb-6">Construction Impact</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span>Machinery Projects</span>
                    <span className="text-2xl font-bold text-accent-300">85+</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Equipment Types</span>
                    <span className="text-2xl font-bold text-accent-300">20+</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Efficiency Improvement</span>
                    <span className="text-2xl font-bold text-accent-300">40%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Safety Enhancement</span>
                    <span className="text-2xl font-bold text-accent-300">60%</span>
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
              Construction Machinery Services
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive engineering solutions for construction equipment.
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

      {/* Equipment Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Equipment Expertise
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Engineering solutions for all types of construction machinery.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {equipment.map((item, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-lg text-center">
                <CheckCircle className="w-8 h-8 text-primary-600 mx-auto mb-4" />
                <h3 className="font-semibold text-gray-900">{item}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-primary-600 to-accent-500 text-white">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Build Better Construction Equipment
          </h2>
          <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
            Partner with construction machinery engineering experts for superior equipment solutions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/quote" className="bg-white text-primary-600 hover:bg-gray-100 font-semibold py-3 px-8 rounded-lg transition-colors">
              Start Engineering Project
            </Link>
            <Link href="/industries/off-highway" className="border-2 border-white text-white hover:bg-white hover:text-primary-600 font-semibold py-3 px-8 rounded-lg transition-colors">
              Off-Highway Solutions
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