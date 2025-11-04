import { Metadata } from 'next'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Contact from '@/components/Contact'
import FloatingCTA from '@/components/FloatingCTA'
import { CheckCircle, TrendingDown, DollarSign, BarChart3, Target } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Value Engineering Services | Yantrik - Cost Optimization & Quality Enhancement',
  description: 'Professional value engineering services to optimize costs while maintaining quality. Reduce expenses by 20-40% without compromising performance.',
}

export default function ValueEngineeringPage() {
  const benefits = [
    { icon: <DollarSign className="w-6 h-6" />, title: '20-40% Cost Reduction', description: 'Significant cost savings without quality compromise' },
    { icon: <TrendingDown className="w-6 h-6" />, title: 'Improved Efficiency', description: 'Streamlined processes and optimized workflows' },
    { icon: <BarChart3 className="w-6 h-6" />, title: 'Enhanced Performance', description: 'Better functionality and reliability' },
    { icon: <Target className="w-6 h-6" />, title: 'Faster Time-to-Market', description: 'Accelerated product development cycles' }
  ]

  const process = [
    {
      step: '01',
      title: 'Information Gathering',
      description: 'Comprehensive analysis of current design, costs, and requirements'
    },
    {
      step: '02',
      title: 'Function Analysis',
      description: 'Identify and evaluate all functions and their associated costs'
    },
    {
      step: '03',
      title: 'Creative Phase',
      description: 'Generate alternative solutions and innovative approaches'
    },
    {
      step: '04',
      title: 'Evaluation & Selection',
      description: 'Assess alternatives and select optimal solutions'
    },
    {
      step: '05',
      title: 'Implementation',
      description: 'Execute approved changes with detailed documentation'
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
                Value Engineering <span className="gradient-text">Excellence</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                Optimize costs while maintaining or improving quality and functionality. 
                Our systematic approach delivers 20-40% cost reductions without compromising performance.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="btn-primary">
                  Start Cost Analysis
                </button>
                <button className="btn-secondary">
                  View Success Stories
                </button>
              </div>
            </div>
            <div className="bg-gradient-to-br from-primary-500 to-accent-500 rounded-2xl p-8">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-white">
                <h3 className="text-2xl font-bold mb-6">Proven Results</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span>Average Cost Reduction</span>
                    <span className="text-2xl font-bold text-accent-300">30%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Projects Completed</span>
                    <span className="text-2xl font-bold text-accent-300">200+</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Client Satisfaction</span>
                    <span className="text-2xl font-bold text-accent-300">98%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Total Savings Generated</span>
                    <span className="text-2xl font-bold text-accent-300">$50M+</span>
                  </div>
                </div>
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
              Why Choose Value Engineering?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Transform your products and processes with our proven value engineering methodology.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 text-primary-600 rounded-full mb-6">
                  {benefit.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{benefit.title}</h3>
                <p className="text-gray-600">{benefit.description}</p>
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
              Our Value Engineering Process
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A systematic 5-phase approach that ensures maximum value optimization.
            </p>
          </div>

          <div className="space-y-8">
            {process.map((phase, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 shadow-lg">
                <div className="flex items-start gap-6">
                  <div className="flex-shrink-0 w-16 h-16 bg-primary-600 text-white rounded-full flex items-center justify-center text-xl font-bold">
                    {phase.step}
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">{phase.title}</h3>
                    <p className="text-lg text-gray-600">{phase.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Study Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="bg-gradient-to-r from-primary-600 to-accent-500 rounded-3xl p-12 text-white">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold mb-6">Success Story: Automotive Component</h2>
                <p className="text-xl text-primary-100 mb-8">
                  We helped a leading automotive manufacturer reduce component costs by 35% 
                  while improving performance and reliability through systematic value engineering.
                </p>
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <div className="text-3xl font-bold text-accent-300 mb-2">35%</div>
                    <div className="text-primary-100">Cost Reduction</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-accent-300 mb-2">$2.5M</div>
                    <div className="text-primary-100">Annual Savings</div>
                  </div>
                </div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8">
                <h3 className="text-xl font-bold mb-6">Project Highlights</h3>
                <ul className="space-y-3">
                  <li className="flex items-center">
                    <CheckCircle className="w-5 h-5 mr-3 text-accent-300" />
                    Material optimization and substitution
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-5 h-5 mr-3 text-accent-300" />
                    Manufacturing process improvement
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-5 h-5 mr-3 text-accent-300" />
                    Design simplification
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-5 h-5 mr-3 text-accent-300" />
                    Supply chain optimization
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Ready to Optimize Your Costs?
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Start your value engineering journey today and discover significant cost savings opportunities.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="btn-primary">
              Get Free Cost Analysis
            </button>
            <button className="btn-secondary">
              Schedule Consultation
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