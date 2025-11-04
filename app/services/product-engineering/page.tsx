import { Metadata } from 'next'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Contact from '@/components/Contact'
import FloatingCTA from '@/components/FloatingCTA'
import { CheckCircle, ArrowRight, Lightbulb, Cog, TestTube, Rocket } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Product Engineering Services | Yantrik - End-to-End Product Development',
  description: 'Complete product engineering services from concept to market launch. CAD design, prototyping, testing, and manufacturing support.',
}

export default function ProductEngineeringPage() {
  const features = [
    'Concept Development & Ideation',
    'CAD Design & 3D Modeling',
    'Engineering Analysis (FEA/CFD)',
    'Rapid Prototyping',
    'Design Validation & Testing',
    'Manufacturing Support',
    'Documentation & Compliance',
    'Project Management'
  ]

  const process = [
    {
      icon: <Lightbulb className="w-8 h-8" />,
      title: 'Concept Development',
      description: 'Transform your ideas into detailed product concepts with feasibility analysis.'
    },
    {
      icon: <Cog className="w-8 h-8" />,
      title: 'Design & Engineering',
      description: 'Create detailed designs using advanced CAD tools and engineering analysis.'
    },
    {
      icon: <TestTube className="w-8 h-8" />,
      title: 'Prototyping & Testing',
      description: 'Build and test prototypes to validate design performance and functionality.'
    },
    {
      icon: <Rocket className="w-8 h-8" />,
      title: 'Launch Support',
      description: 'Provide manufacturing support and documentation for successful product launch.'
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
                Product Engineering <span className="gradient-text">Excellence</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                End-to-end product development services that transform your innovative ideas 
                into market-ready products with precision engineering and proven methodologies.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="btn-primary">
                  Start Your Project
                </button>
                <button className="btn-secondary">
                  View Case Studies
                </button>
              </div>
            </div>
            <div className="bg-gradient-to-br from-primary-500 to-accent-500 rounded-2xl p-8">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-white">
                <h3 className="text-2xl font-bold mb-4">Why Choose Our Product Engineering?</h3>
                <ul className="space-y-3">
                  <li className="flex items-center">
                    <CheckCircle className="w-5 h-5 mr-3 text-accent-300" />
                    30% faster time-to-market
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-5 h-5 mr-3 text-accent-300" />
                    ISO 9001 certified processes
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-5 h-5 mr-3 text-accent-300" />
                    500+ successful product launches
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-5 h-5 mr-3 text-accent-300" />
                    98% client satisfaction rate
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Comprehensive Product Engineering Services
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our product engineering services cover every aspect of product development, 
              ensuring your vision becomes a successful market reality.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6 hover:shadow-lg transition-shadow">
                <CheckCircle className="w-8 h-8 text-primary-600 mb-4" />
                <h3 className="font-semibold text-gray-900">{feature}</h3>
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
              Our Product Engineering Process
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A proven 4-step methodology that ensures successful product development from concept to launch.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((step, index) => (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-600 text-white rounded-full mb-6">
                  {step.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{step.title}</h3>
                <p className="text-gray-600">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-primary-600 to-accent-500 text-white">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Bring Your Product to Life?
          </h2>
          <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
            Let's discuss your product engineering needs and create a customized development plan.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-primary-600 hover:bg-gray-100 font-semibold py-3 px-8 rounded-lg transition-colors">
              Get Free Consultation
            </button>
            <button className="border-2 border-white text-white hover:bg-white hover:text-primary-600 font-semibold py-3 px-8 rounded-lg transition-colors">
              Download Brochure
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