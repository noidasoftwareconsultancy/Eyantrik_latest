import { Metadata } from 'next'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Contact from '@/components/Contact'
import FloatingCTA from '@/components/FloatingCTA'
import { Calculator, Users, Database, Shield, ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Engineering Solutions & Tools | Yantrik - Specialized Engineering Resources',
  description: 'Comprehensive engineering solutions including cost estimators, manpower services, electronic catalogues, and specialized tools for engineering teams.',
}

export default function SolutionsPage() {
  const solutions = [
    {
      icon: <Calculator className="w-12 h-12" />,
      title: 'Manufacturing Cost Estimator',
      description: 'Advanced cost estimation tools for accurate manufacturing cost predictions and budgeting.',
      features: ['Material Cost Analysis', 'Labor Cost Calculation', 'Overhead Estimation', 'ROI Analysis'],
      link: '/solutions/manufacturing-cost-estimator'
    },
    {
      icon: <Users className="w-12 h-12" />,
      title: 'Engineering ManPower',
      description: 'Skilled engineering professionals and team augmentation services for your projects.',
      features: ['Skilled Engineers', 'Project Teams', 'Flexible Engagement', 'Quality Assurance'],
      link: '/solutions/engineering-manpower'
    },
    {
      icon: <Database className="w-12 h-12" />,
      title: 'Electronic Catalogues',
      description: 'Comprehensive digital catalogs for engineering components and specifications.',
      features: ['Component Database', 'Specifications', 'Compatibility Check', 'Procurement Support'],
      link: '/solutions/electronic-catalogues'
    },
    {
      icon: <Shield className="w-12 h-12" />,
      title: 'Personal Protection Equipment',
      description: 'Specialized PPE solutions designed for engineering and industrial environments.',
      features: ['Safety Compliance', 'Custom Design', 'Quality Testing', 'Certification Support'],
      link: '/solutions/personal-protection-equipments'
    }
  ]

  return (
    <main className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-br from-primary-50 via-white to-accent-50">
        <div className="container-custom">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Engineering <span className="gradient-text">Solutions</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              Comprehensive tools, resources, and services designed to enhance your engineering 
              capabilities and streamline your development processes.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="btn-primary">
                Explore Solutions
              </button>
              <button className="btn-secondary">
                Request Demo
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Solutions Grid */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Solution Portfolio
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Specialized tools and services that empower engineering teams to work more efficiently and effectively.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {solutions.map((solution, index) => (
              <div key={index} className="bg-gray-50 rounded-2xl p-8 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                <div className="flex items-start gap-6">
                  <div className="flex-shrink-0 text-primary-600">
                    {solution.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">{solution.title}</h3>
                    <p className="text-gray-600 mb-6">{solution.description}</p>
                    
                    <div className="mb-6">
                      <h4 className="font-semibold text-gray-900 mb-3">Key Features:</h4>
                      <ul className="space-y-2">
                        {solution.features.map((feature, featureIndex) => (
                          <li key={featureIndex} className="flex items-center text-gray-600">
                            <div className="w-2 h-2 bg-primary-600 rounded-full mr-3"></div>
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <a
                      href={solution.link}
                      className="inline-flex items-center text-primary-600 font-semibold hover:text-primary-700 transition-colors group"
                    >
                      Learn More
                      <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose Our Solutions?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Proven benefits that drive engineering excellence and business success.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl p-8 text-center shadow-lg">
              <div className="text-4xl font-bold text-primary-600 mb-4">50%</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Time Savings</h3>
              <p className="text-gray-600">Reduce project timelines with our efficient tools and processes</p>
            </div>
            <div className="bg-white rounded-2xl p-8 text-center shadow-lg">
              <div className="text-4xl font-bold text-primary-600 mb-4">30%</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Cost Reduction</h3>
              <p className="text-gray-600">Lower operational costs through optimized workflows</p>
            </div>
            <div className="bg-white rounded-2xl p-8 text-center shadow-lg">
              <div className="text-4xl font-bold text-primary-600 mb-4">99%</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Accuracy</h3>
              <p className="text-gray-600">Precise calculations and reliable results every time</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-primary-600 to-accent-500 text-white">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Transform Your Engineering Process?
          </h2>
          <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
            Discover how our solutions can enhance your engineering capabilities and drive better results.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-primary-600 hover:bg-gray-100 font-semibold py-3 px-8 rounded-lg transition-colors">
              Request Demo
            </button>
            <button className="border-2 border-white text-white hover:bg-white hover:text-primary-600 font-semibold py-3 px-8 rounded-lg transition-colors">
              Contact Sales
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