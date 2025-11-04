'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, TrendingUp, Clock, DollarSign, Users } from 'lucide-react'
import { useState } from 'react'

const CaseStudies = () => {
  const [activeCase, setActiveCase] = useState(0)

  const caseStudies = [
    {
      title: 'Smart Manufacturing System',
      client: 'TechFlow Industries',
      industry: 'Manufacturing',
      challenge: 'Outdated production line causing 40% efficiency loss and quality issues',
      solution: 'Implemented IoT-enabled smart manufacturing system with real-time monitoring and predictive maintenance',
      results: [
        { icon: <TrendingUp className="w-5 h-5" />, metric: '60%', description: 'Efficiency Increase' },
        { icon: <DollarSign className="w-5 h-5" />, metric: '$2.5M', description: 'Annual Savings' },
        { icon: <Clock className="w-5 h-5" />, metric: '8 Weeks', description: 'Implementation Time' }
      ],
      image: '/api/placeholder/600/400',
      tags: ['IoT', 'Automation', 'Manufacturing']
    },
    {
      title: 'Medical Device Innovation',
      client: 'MedDevice Corp',
      industry: 'Healthcare',
      challenge: 'Need for portable cardiac monitoring device with FDA compliance',
      solution: 'Developed compact, wireless cardiac monitor with cloud connectivity and mobile app integration',
      results: [
        { icon: <Users className="w-5 h-5" />, metric: '95%', description: 'Accuracy Rate' },
        { icon: <Clock className="w-5 h-5" />, metric: '6 Months', description: 'FDA Approval' },
        { icon: <TrendingUp className="w-5 h-5" />, metric: '300%', description: 'ROI in Year 1' }
      ],
      image: '/api/placeholder/600/400',
      tags: ['Medical', 'FDA', 'IoT']
    },
    {
      title: 'Electric Vehicle Components',
      client: 'AutoTech Dynamics',
      industry: 'Automotive',
      challenge: 'High manufacturing costs and performance limitations in EV battery systems',
      solution: 'Redesigned battery management system with advanced thermal management and cost optimization',
      results: [
        { icon: <DollarSign className="w-5 h-5" />, metric: '30%', description: 'Cost Reduction' },
        { icon: <TrendingUp className="w-5 h-5" />, metric: '25%', description: 'Performance Boost' },
        { icon: <Clock className="w-5 h-5" />, metric: '12 Weeks', description: 'Development Time' }
      ],
      image: '/api/placeholder/600/400',
      tags: ['Automotive', 'EV', 'Optimization']
    }
  ]

  return (
    <section className="section-padding bg-gradient-to-br from-gray-50 to-white">
      <div className="container-custom">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Success Stories That Inspire
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover how we've helped companies across industries transform their challenges into breakthrough solutions.
          </p>
        </motion.div>

        {/* Case Study Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {caseStudies.map((study, index) => (
            <button
              key={index}
              onClick={() => setActiveCase(index)}
              className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                activeCase === index
                  ? 'bg-primary-600 text-white shadow-lg'
                  : 'bg-white text-gray-600 hover:bg-primary-50 hover:text-primary-600 border border-gray-200'
              }`}
            >
              {study.industry}
            </button>
          ))}
        </div>

        {/* Active Case Study */}
        <motion.div
          key={activeCase}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-white rounded-3xl shadow-2xl overflow-hidden"
        >
          <div className="grid lg:grid-cols-2 gap-0">
            {/* Content Side */}
            <div className="p-8 lg:p-12">
              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-6">
                {caseStudies[activeCase].tags.map((tag, index) => (
                  <span
                    key={index}
                    className="bg-primary-100 text-primary-600 px-3 py-1 rounded-full text-sm font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Title and Client */}
              <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2">
                {caseStudies[activeCase].title}
              </h3>
              <p className="text-primary-600 font-semibold mb-6">
                {caseStudies[activeCase].client}
              </p>

              {/* Challenge */}
              <div className="mb-6">
                <h4 className="text-lg font-semibold text-gray-900 mb-3">Challenge</h4>
                <p className="text-gray-600 leading-relaxed">
                  {caseStudies[activeCase].challenge}
                </p>
              </div>

              {/* Solution */}
              <div className="mb-8">
                <h4 className="text-lg font-semibold text-gray-900 mb-3">Solution</h4>
                <p className="text-gray-600 leading-relaxed">
                  {caseStudies[activeCase].solution}
                </p>
              </div>

              {/* Results */}
              <div className="mb-8">
                <h4 className="text-lg font-semibold text-gray-900 mb-4">Results</h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {caseStudies[activeCase].results.map((result, index) => (
                    <div key={index} className="text-center p-4 bg-gray-50 rounded-xl">
                      <div className="inline-flex items-center justify-center w-10 h-10 bg-primary-100 text-primary-600 rounded-lg mb-2">
                        {result.icon}
                      </div>
                      <div className="text-2xl font-bold text-gray-900 mb-1">
                        {result.metric}
                      </div>
                      <div className="text-sm text-gray-600">
                        {result.description}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* CTA */}
              <button className="group flex items-center text-primary-600 font-semibold hover:text-primary-700 transition-colors">
                View Full Case Study
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            {/* Image Side */}
            <div className="bg-gradient-to-br from-primary-500 to-accent-500 p-8 lg:p-12 flex items-center justify-center">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 w-full max-w-md">
                <div className="space-y-4">
                  <div className="h-4 bg-white/20 rounded w-3/4"></div>
                  <div className="h-4 bg-white/20 rounded w-1/2"></div>
                  <div className="h-4 bg-white/20 rounded w-2/3"></div>
                  <div className="grid grid-cols-2 gap-4 mt-8">
                    <div className="h-20 bg-white/10 rounded-lg"></div>
                    <div className="h-20 bg-white/10 rounded-lg"></div>
                  </div>
                  <div className="h-32 bg-white/10 rounded-lg mt-4"></div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            Ready to Create Your Success Story?
          </h3>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Let's discuss how we can help you achieve similar results for your engineering challenges.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/quote" className="btn-primary text-center">
              Start Your Project
            </Link>
            <Link href="/about" className="btn-secondary text-center">
              View All Case Studies
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default CaseStudies