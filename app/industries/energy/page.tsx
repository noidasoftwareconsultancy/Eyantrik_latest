import { Metadata } from 'next'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Contact from '@/components/Contact'
import FloatingCTA from '@/components/FloatingCTA'
import { CheckCircle, Zap, Sun, Wind, Battery } from 'lucide-react'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Energy Engineering Solutions | Yantrik - Renewable & Power Systems',
  description: 'Engineering solutions for energy sector including renewable energy, power systems, and energy storage. Sustainable energy technology development.',
}

export default function EnergyPage() {
  const services = [
    {
      icon: <Sun className="w-8 h-8" />,
      title: 'Solar Energy Systems',
      description: 'Design and optimization of solar power generation systems'
    },
    {
      icon: <Wind className="w-8 h-8" />,
      title: 'Wind Power Solutions',
      description: 'Wind turbine design and wind farm optimization'
    },
    {
      icon: <Battery className="w-8 h-8" />,
      title: 'Energy Storage',
      description: 'Advanced battery systems and energy storage solutions'
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: 'Power Systems',
      description: 'Electrical grid integration and power distribution systems'
    }
  ]

  const technologies = [
    'Solar Photovoltaic',
    'Wind Turbines',
    'Hydroelectric',
    'Geothermal',
    'Energy Storage',
    'Smart Grid',
    'Power Electronics',
    'Energy Management'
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
                Energy Engineering <span className="gradient-text">Solutions</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                Advanced engineering solutions for the energy sector. From renewable energy systems 
                to smart grid technologies, powering a sustainable future.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/quote" className="btn-primary">
                  Energy Solutions
                </Link>
                <Link href="/contact" className="btn-secondary">
                  Technical Consultation
                </Link>
              </div>
            </div>
            <div className="bg-gradient-to-br from-primary-500 to-accent-500 rounded-2xl p-8">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-white">
                <h3 className="text-2xl font-bold mb-6">Energy Impact</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span>Energy Projects</span>
                    <span className="text-2xl font-bold text-accent-300">90+</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>MW Capacity Designed</span>
                    <span className="text-2xl font-bold text-accent-300">500+</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Efficiency Improvement</span>
                    <span className="text-2xl font-bold text-accent-300">25%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>CO2 Reduction</span>
                    <span className="text-2xl font-bold text-accent-300">1M Tons</span>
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
              Energy Engineering Services
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive solutions for sustainable energy systems and technologies.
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

      {/* Technologies Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Energy Technologies
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Expertise across all major energy technologies and systems.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {technologies.map((tech, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-lg text-center">
                <CheckCircle className="w-8 h-8 text-primary-600 mx-auto mb-4" />
                <h3 className="font-semibold text-gray-900">{tech}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-primary-600 to-accent-500 text-white">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Power the Future with Clean Energy
          </h2>
          <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
            Partner with energy engineering experts to develop sustainable and efficient energy solutions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/quote" className="bg-white text-primary-600 hover:bg-gray-100 font-semibold py-3 px-8 rounded-lg transition-colors">
              Start Energy Project
            </Link>
            <Link href="/industries/electronics" className="border-2 border-white text-white hover:bg-white hover:text-primary-600 font-semibold py-3 px-8 rounded-lg transition-colors">
              Electronics Solutions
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