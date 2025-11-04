import { Metadata } from 'next'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Contact from '@/components/Contact'
import FloatingCTA from '@/components/FloatingCTA'
import { CheckCircle, BookOpen, Users, Monitor, Lightbulb } from 'lucide-react'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Education Engineering Solutions | Yantrik - Educational Technology & Systems',
  description: 'Engineering solutions for education sector including educational technology, laboratory equipment, and learning systems development.',
}

export default function EducationPage() {
  const services = [
    {
      icon: <BookOpen className="w-8 h-8" />,
      title: 'Educational Technology',
      description: 'Advanced learning technologies and educational software systems'
    },
    {
      icon: <Monitor className="w-8 h-8" />,
      title: 'Laboratory Equipment',
      description: 'Design and development of educational laboratory equipment'
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: 'Training Systems',
      description: 'Interactive training and simulation systems for education'
    },
    {
      icon: <Lightbulb className="w-8 h-8" />,
      title: 'Innovation Labs',
      description: 'Complete innovation laboratory setup and equipment'
    }
  ]

  const solutions = [
    'STEM Education Tools',
    'Engineering Labs',
    'Research Equipment',
    'Simulation Systems',
    'Interactive Learning',
    'Assessment Tools',
    'Virtual Reality Labs',
    'Maker Spaces'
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
                Education Engineering <span className="gradient-text">Solutions</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                Innovative engineering solutions for educational institutions. 
                From STEM laboratories to advanced learning technologies that inspire the next generation.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/quote" className="btn-primary">
                  Education Solutions
                </Link>
                <Link href="/contact" className="btn-secondary">
                  Educational Consultation
                </Link>
              </div>
            </div>
            <div className="bg-gradient-to-br from-primary-500 to-accent-500 rounded-2xl p-8">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-white">
                <h3 className="text-2xl font-bold mb-6">Education Impact</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span>Educational Projects</span>
                    <span className="text-2xl font-bold text-accent-300">45+</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Institutions Served</span>
                    <span className="text-2xl font-bold text-accent-300">25+</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Students Impacted</span>
                    <span className="text-2xl font-bold text-accent-300">10K+</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Learning Improvement</span>
                    <span className="text-2xl font-bold text-accent-300">40%</span>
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
              Educational Engineering Services
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive solutions for modern educational environments.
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

      {/* Solutions Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Educational Solutions
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Innovative tools and systems for enhanced learning experiences.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {solutions.map((solution, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-lg text-center">
                <CheckCircle className="w-8 h-8 text-primary-600 mx-auto mb-4" />
                <h3 className="font-semibold text-gray-900">{solution}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-primary-600 to-accent-500 text-white">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Transform Education Through Engineering
          </h2>
          <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
            Partner with educational engineering experts to create inspiring learning environments.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/quote" className="bg-white text-primary-600 hover:bg-gray-100 font-semibold py-3 px-8 rounded-lg transition-colors">
              Start Education Project
            </Link>
            <Link href="/industries" className="border-2 border-white text-white hover:bg-white hover:text-primary-600 font-semibold py-3 px-8 rounded-lg transition-colors">
              View All Industries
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