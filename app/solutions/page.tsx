import { Metadata } from 'next'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Contact from '@/components/Contact'
import FloatingCTA from '@/components/FloatingCTA'
import { Calculator, Users, Database, Shield, ArrowRight, Zap, TrendingUp } from 'lucide-react'
import Link from 'next/link'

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
      link: '/solutions/manufacturing-cost-estimator',
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: <Users className="w-12 h-12" />,
      title: 'Engineering ManPower',
      description: 'Skilled engineering professionals and team augmentation services for your projects.',
      features: ['Skilled Engineers', 'Project Teams', 'Flexible Engagement', 'Quality Assurance'],
      link: '/solutions/engineering-manpower',
      color: 'from-green-500 to-green-600'
    },
    {
      icon: <Database className="w-12 h-12" />,
      title: 'Electronic Catalogues',
      description: 'Comprehensive digital catalogs for engineering components and specifications.',
      features: ['Component Database', 'Specifications', 'Compatibility Check', 'Procurement Support'],
      link: '/solutions/electronic-catalogues',
      color: 'from-purple-500 to-purple-600'
    },
    {
      icon: <Shield className="w-12 h-12" />,
      title: 'Personal Protection Equipment',
      description: 'Specialized PPE solutions designed for engineering and industrial environments.',
      features: ['Safety Compliance', 'Custom Design', 'Quality Testing', 'Certification Support'],
      link: '/solutions/personal-protection-equipments',
      color: 'from-orange-500 to-orange-600'
    }
  ]

  return (
    <main className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-br from-blue-50 via-white to-green-50 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800">
        <div className="container-custom">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 px-4 py-2 rounded-full mb-6">
              <Zap className="w-4 h-4" />
              <span className="text-sm font-semibold">Our Solutions</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-6">
              Engineering <span className="gradient-text">Solutions</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
              Comprehensive tools, resources, and services designed to enhance your engineering 
              capabilities and streamline your development processes.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/quote" className="btn-primary text-center">
                Explore Solutions
              </Link>
              <Link href="/contact" className="btn-secondary text-center">
                Request Demo
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Solutions Grid */}
      <section className="section-padding bg-white dark:bg-gray-900">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Our Solution Portfolio
            </h2>
            <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Specialized tools and services that empower engineering teams to work more efficiently
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {solutions.map((solution, index) => (
              <div key={index} className="bg-gray-50 dark:bg-gray-800 rounded-3xl p-8 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-200 dark:border-gray-700">
                <div className="flex items-start gap-6">
                  <div className={`flex-shrink-0 w-16 h-16 bg-gradient-to-r ${solution.color} rounded-xl flex items-center justify-center text-white shadow-lg`}>
                    {solution.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">{solution.title}</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">{solution.description}</p>
                    
                    <div className="mb-6">
                      <h4 className="font-semibold text-gray-900 dark:text-white mb-3">Key Features:</h4>
                      <ul className="space-y-2">
                        {solution.features.map((feature, featureIndex) => (
                          <li key={featureIndex} className="flex items-center text-gray-600 dark:text-gray-300">
                            <div className="w-2 h-2 bg-blue-600 rounded-full mr-3"></div>
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <Link
                      href={solution.link}
                      className="inline-flex items-center text-blue-600 dark:text-blue-400 font-semibold hover:text-blue-700 dark:hover:text-blue-300 transition-colors group"
                    >
                      Learn More
                      <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="section-padding bg-gray-50 dark:bg-gray-800">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Why Choose Our Solutions?
            </h2>
            <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Proven benefits that drive engineering excellence and business success
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { value: '50%', label: 'Time Savings', desc: 'Reduce project timelines with our efficient tools' },
              { value: '30%', label: 'Cost Reduction', desc: 'Lower operational costs through optimization' },
              { value: '99%', label: 'Accuracy', desc: 'Precise calculations and reliable results' }
            ].map((stat, i) => (
              <div key={i} className="bg-white dark:bg-gray-900 rounded-2xl p-8 text-center shadow-lg">
                <div className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-green-500 bg-clip-text text-transparent mb-4">{stat.value}</div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{stat.label}</h3>
                <p className="text-gray-600 dark:text-gray-300">{stat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-blue-600 to-green-500 text-white">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Ready to Transform Your Engineering Process?
          </h2>
          <p className="text-lg md:text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Discover how our solutions can enhance your engineering capabilities and drive better results
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/quote" className="inline-flex items-center justify-center bg-white text-blue-600 hover:bg-gray-100 font-bold py-4 px-8 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg">
              Request Demo
            </Link>
            <Link href="/contact" className="inline-flex items-center justify-center border-2 border-white text-white hover:bg-white hover:text-blue-600 font-bold py-4 px-8 rounded-xl transition-all duration-300">
              Contact Sales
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
