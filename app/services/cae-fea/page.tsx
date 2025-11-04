import { Metadata } from 'next'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Contact from '@/components/Contact'
import FloatingCTA from '@/components/FloatingCTA'
import { CheckCircle, Activity, Zap, Shield, BarChart3 } from 'lucide-react'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'CAE/FEA Analysis Services | Yantrik - Computer-Aided Engineering Solutions',
  description: 'Advanced CAE/FEA analysis services for structural, thermal, and fluid dynamics simulations. Optimize your designs with precise engineering analysis.',
}

export default function CAEFEAPage() {
  const services = [
    {
      icon: <Activity className="w-8 h-8" />,
      title: 'Structural Analysis',
      description: 'Stress, strain, and deformation analysis for mechanical components'
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: 'Thermal Analysis',
      description: 'Heat transfer and thermal stress analysis for optimal performance'
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: 'Fluid Dynamics',
      description: 'CFD analysis for flow optimization and pressure distribution'
    },
    {
      icon: <BarChart3 className="w-8 h-8" />,
      title: 'Vibration Analysis',
      description: 'Modal and harmonic analysis for dynamic behavior prediction'
    }
  ]

  const software = [
    'ANSYS Workbench',
    'SolidWorks Simulation',
    'Abaqus',
    'COMSOL Multiphysics',
    'Nastran',
    'LS-DYNA',
    'Fluent',
    'MATLAB'
  ]

  const applications = [
    'Product Design Validation',
    'Failure Analysis',
    'Design Optimization',
    'Material Selection',
    'Safety Assessment',
    'Performance Prediction',
    'Cost Reduction',
    'Time-to-Market Acceleration'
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
                CAE/FEA Analysis <span className="gradient-text">Expertise</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                Advanced computer-aided engineering and finite element analysis services 
                to validate, optimize, and enhance your product designs with precision.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/quote" className="btn-primary">
                  Request Analysis
                </Link>
                <Link href="/contact" className="btn-secondary">
                  Technical Consultation
                </Link>
              </div>
            </div>
            <div className="bg-gradient-to-br from-primary-500 to-accent-500 rounded-2xl p-8">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-white">
                <h3 className="text-2xl font-bold mb-6">Analysis Capabilities</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span>Simulations Completed</span>
                    <span className="text-2xl font-bold text-accent-300">1000+</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Analysis Types</span>
                    <span className="text-2xl font-bold text-accent-300">15+</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Accuracy Rate</span>
                    <span className="text-2xl font-bold text-accent-300">99%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Cost Savings</span>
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
              CAE/FEA Analysis Services
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive simulation and analysis capabilities for all engineering disciplines.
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

      {/* Software & Applications */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Software Expertise</h2>
              <div className="grid md:grid-cols-2 gap-4">
                {software.map((tool, index) => (
                  <div key={index} className="bg-white rounded-xl p-4 shadow-lg">
                    <CheckCircle className="w-5 h-5 text-primary-600 mb-2" />
                    <h3 className="font-semibold text-gray-900">{tool}</h3>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Applications</h2>
              <div className="grid md:grid-cols-2 gap-4">
                {applications.map((app, index) => (
                  <div key={index} className="bg-white rounded-xl p-4 shadow-lg">
                    <BarChart3 className="w-5 h-5 text-accent-600 mb-2" />
                    <h3 className="font-semibold text-gray-900">{app}</h3>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose Our CAE/FEA Services?
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-primary-600 mb-4">50%</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Faster Development</h3>
              <p className="text-gray-600">Reduce physical testing and accelerate product development</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary-600 mb-4">40%</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Cost Reduction</h3>
              <p className="text-gray-600">Minimize material waste and optimize designs early</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary-600 mb-4">99%</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Accuracy</h3>
              <p className="text-gray-600">Precise predictions validated against real-world results</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-primary-600 to-accent-500 text-white">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Optimize Your Designs?
          </h2>
          <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
            Leverage advanced simulation capabilities to validate and enhance your product performance.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/quote" className="bg-white text-primary-600 hover:bg-gray-100 font-semibold py-3 px-8 rounded-lg transition-colors">
              Start Analysis Project
            </Link>
            <Link href="/services/product-engineering" className="border-2 border-white text-white hover:bg-white hover:text-primary-600 font-semibold py-3 px-8 rounded-lg transition-colors">
              Product Engineering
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