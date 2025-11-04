import { Metadata } from 'next'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Contact from '@/components/Contact'
import FloatingCTA from '@/components/FloatingCTA'
import { CheckCircle, Printer, Wrench, TestTube, Zap } from 'lucide-react'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Rapid Prototyping Services | Yantrik - Fast Product Development',
  description: 'Professional rapid prototyping services including 3D printing, CNC machining, and functional testing. Accelerate your product development cycle.',
}

export default function PrototypingPage() {
  const services = [
    {
      icon: <Printer className="w-8 h-8" />,
      title: '3D Printing',
      description: 'Advanced additive manufacturing for rapid concept validation'
    },
    {
      icon: <Wrench className="w-8 h-8" />,
      title: 'CNC Machining',
      description: 'Precision machining for functional prototypes and tooling'
    },
    {
      icon: <TestTube className="w-8 h-8" />,
      title: 'Functional Testing',
      description: 'Comprehensive testing to validate prototype performance'
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: 'Rapid Iteration',
      description: 'Quick design modifications and multiple prototype versions'
    }
  ]

  const technologies = [
    'SLA/SLS 3D Printing',
    'FDM/FFF Printing',
    'Metal 3D Printing',
    'CNC Milling',
    'CNC Turning',
    'Injection Molding',
    'Vacuum Casting',
    'Sheet Metal Fabrication'
  ]

  const materials = [
    'Engineering Plastics',
    'Metal Alloys',
    'Composite Materials',
    'Rubber & Elastomers',
    'Ceramics',
    'Bio-compatible Materials',
    'Conductive Materials',
    'Transparent Materials'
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
                Rapid Prototyping <span className="gradient-text">Solutions</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                Transform your ideas into tangible prototypes quickly and cost-effectively. 
                From concept models to functional prototypes, we accelerate your development process.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/quote" className="btn-primary">
                  Get Prototype Quote
                </Link>
                <Link href="/contact" className="btn-secondary">
                  Discuss Requirements
                </Link>
              </div>
            </div>
            <div className="bg-gradient-to-br from-primary-500 to-accent-500 rounded-2xl p-8">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-white">
                <h3 className="text-2xl font-bold mb-6">Prototyping Stats</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span>Prototypes Built</span>
                    <span className="text-2xl font-bold text-accent-300">2000+</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Average Lead Time</span>
                    <span className="text-2xl font-bold text-accent-300">3 Days</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Success Rate</span>
                    <span className="text-2xl font-bold text-accent-300">98%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Material Options</span>
                    <span className="text-2xl font-bold text-accent-300">50+</span>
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
              Prototyping Services
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive prototyping solutions for every stage of product development.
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

      {/* Technologies & Materials */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Manufacturing Technologies</h2>
              <div className="grid md:grid-cols-2 gap-4">
                {technologies.map((tech, index) => (
                  <div key={index} className="bg-white rounded-xl p-4 shadow-lg">
                    <CheckCircle className="w-5 h-5 text-primary-600 mb-2" />
                    <h3 className="font-semibold text-gray-900">{tech}</h3>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Available Materials</h2>
              <div className="grid md:grid-cols-2 gap-4">
                {materials.map((material, index) => (
                  <div key={index} className="bg-white rounded-xl p-4 shadow-lg">
                    <Wrench className="w-5 h-5 text-accent-600 mb-2" />
                    <h3 className="font-semibold text-gray-900">{material}</h3>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process Timeline */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Prototyping Process
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From design to delivery in record time.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">1</div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Design Review</h3>
              <p className="text-gray-600">Analyze requirements and optimize for manufacturing</p>
              <div className="text-sm text-primary-600 font-semibold mt-2">Same Day</div>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">2</div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Manufacturing</h3>
              <p className="text-gray-600">Produce prototype using optimal technology</p>
              <div className="text-sm text-primary-600 font-semibold mt-2">1-3 Days</div>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">3</div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Quality Check</h3>
              <p className="text-gray-600">Thorough inspection and testing</p>
              <div className="text-sm text-primary-600 font-semibold mt-2">Same Day</div>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">4</div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Delivery</h3>
              <p className="text-gray-600">Fast shipping with detailed documentation</p>
              <div className="text-sm text-primary-600 font-semibold mt-2">1-2 Days</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-primary-600 to-accent-500 text-white">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Build Your Prototype?
          </h2>
          <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
            Get your prototype in as little as 3 days. Upload your design and receive an instant quote.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/quote" className="bg-white text-primary-600 hover:bg-gray-100 font-semibold py-3 px-8 rounded-lg transition-colors">
              Upload Design & Quote
            </Link>
            <Link href="/services/product-design" className="border-2 border-white text-white hover:bg-white hover:text-primary-600 font-semibold py-3 px-8 rounded-lg transition-colors">
              Need Design Help?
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