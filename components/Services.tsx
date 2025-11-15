'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import {
  Cog,
  Lightbulb,
  Settings,
  Monitor,
  Wrench,
  Shield,
  ArrowRight,
  CheckCircle,
  Zap
} from 'lucide-react'

const Services = () => {
  const services = [
    {
      icon: <Lightbulb className="w-8 h-8" />,
      title: 'Product Engineering',
      description: 'End-to-end product development from concept to market launch',
      features: ['CAD Design', 'Prototyping', 'Validation', 'Manufacturing'],
      color: 'from-blue-500 to-blue-600',
      popular: true
    },
    {
      icon: <Cog className="w-8 h-8" />,
      title: 'Value Engineering',
      description: 'Optimize costs while maintaining quality and functionality',
      features: ['Cost Analysis', 'Material Selection', 'Process Optimization', 'Quality Assurance'],
      color: 'from-green-500 to-green-600'
    },
    {
      icon: <Monitor className="w-8 h-8" />,
      title: 'Embedded Systems',
      description: 'Custom embedded solutions for IoT and automation',
      features: ['PCB Design', 'Firmware Dev', 'IoT Integration', 'Testing'],
      color: 'from-purple-500 to-purple-600'
    },
    {
      icon: <Settings className="w-8 h-8" />,
      title: 'Product Optimization',
      description: 'Enhance existing products for better performance',
      features: ['Performance Analysis', 'Design Improvements', 'Cost Reduction', 'Compliance'],
      color: 'from-orange-500 to-orange-600'
    },
    {
      icon: <Wrench className="w-8 h-8" />,
      title: 'System Automation',
      description: 'Automate processes for increased efficiency',
      features: ['Process Design', 'Control Systems', 'Integration', 'Maintenance'],
      color: 'from-red-500 to-red-600'
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: 'Software Support',
      description: 'Comprehensive software solutions and support',
      features: ['Custom Development', 'Integration', '24/7 Support', 'Updates'],
      color: 'from-indigo-500 to-indigo-600'
    }
  ]

  return (
    <section id="services" className="section-padding bg-white dark:bg-gray-900">
      <div className="container-custom">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 px-4 py-2 rounded-full mb-4">
            <Zap className="w-4 h-4" />
            <span className="text-sm font-semibold">Our Services</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Engineering Solutions That Drive Results
          </h2>
          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Comprehensive services tailored to transform your ideas into market-ready products
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative"
            >
              <div className={`relative bg-white dark:bg-gray-800 rounded-2xl p-6 lg:p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-2 ${
                service.popular 
                  ? 'border-blue-200 dark:border-blue-800' 
                  : 'border-gray-100 dark:border-gray-700 hover:border-blue-200 dark:hover:border-blue-800'
              }`}>
                {/* Popular Badge */}
                {service.popular && (
                  <div className="absolute -top-3 left-6 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-4 py-1 rounded-full text-xs font-bold shadow-lg">
                    MOST POPULAR
                  </div>
                )}

                {/* Icon */}
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-xl mb-6 bg-gradient-to-r ${service.color} text-white shadow-lg`}>
                  {service.icon}
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                  {service.description}
                </p>

                {/* Features */}
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-sm text-gray-600 dark:text-gray-300">
                      <CheckCircle className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* Hover Arrow */}
                <div className="flex items-center text-blue-600 dark:text-blue-400 font-semibold text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                  Learn More
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-16"
        >
          <div className="bg-gradient-to-r from-blue-600 to-green-500 rounded-3xl p-8 lg:p-12 text-white text-center shadow-2xl">
            <h3 className="text-2xl lg:text-3xl font-bold mb-4">
              Ready to Start Your Project?
            </h3>
            <p className="text-blue-100 mb-8 max-w-2xl mx-auto text-lg">
              Get a free consultation and detailed project proposal within 24 hours
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                href="/quote" 
                className="inline-flex items-center justify-center bg-white text-blue-600 hover:bg-gray-100 font-bold py-4 px-8 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                Get Free Quote
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
              <Link 
                href="/contact" 
                className="inline-flex items-center justify-center border-2 border-white text-white hover:bg-white hover:text-blue-600 font-bold py-4 px-8 rounded-xl transition-all duration-300"
              >
                Schedule Call
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Services
