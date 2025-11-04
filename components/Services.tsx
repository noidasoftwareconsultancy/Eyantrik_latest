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
  CheckCircle
} from 'lucide-react'

const Services = () => {
  const services = [
    {
      icon: <Lightbulb className="w-8 h-8" />,
      title: 'Product Engineering',
      description: 'End-to-end product development from concept to market launch with proven methodologies',
      features: ['CAD Design & 3D Modeling', 'Rapid Prototyping', 'Design Validation', 'Manufacturing Support'],
      popular: true,
      // timeline: '4-12 weeks',
      // startingPrice: 'From $5,000'
    },
    {
      icon: <Cog className="w-8 h-8" />,
      title: 'Value Engineering',
      description: 'Optimize costs while maintaining quality and functionality through systematic analysis',
      features: ['Cost Analysis & Reduction', 'Material Selection', 'Process Optimization', 'Quality Assurance'],
      // timeline: '2-6 weeks',
      // startingPrice: 'From $3,000'
    },
    {
      icon: <Monitor className="w-8 h-8" />,
      title: 'Embedded Systems',
      description: 'Custom embedded solutions for IoT, automation, and smart device applications',
      features: ['PCB Design & Layout', 'Firmware Development', 'IoT Integration', 'Testing & Validation'],
      // timeline: '6-16 weeks',
      // startingPrice: 'From $8,000'
    },
    {
      icon: <Settings className="w-8 h-8" />,
      title: 'Product Optimization',
      description: 'Enhance existing products for better performance, efficiency, and market competitiveness',
      features: ['Performance Analysis', 'Design Improvements', 'Cost Reduction', 'Compliance Updates'],
      // timeline: '3-8 weeks',
      // startingPrice: 'From $4,000'
    },
    {
      icon: <Wrench className="w-8 h-8" />,
      title: 'System Automation',
      description: 'Automate processes for increased efficiency, reduced errors, and improved productivity',
      features: ['Process Design', 'Control Systems', 'System Integration', 'Maintenance Planning'],
      // timeline: '8-20 weeks',
      // startingPrice: 'From $10,000'
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: 'Software Support',
      description: 'Comprehensive software solutions and ongoing support for engineering applications',
      features: ['Custom Software Development', 'System Integration', '24/7 Support', 'Regular Updates'],
      // timeline: '4-12 weeks',
      // startingPrice: 'From $6,000'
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
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            Major Services We Provide
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Comprehensive engineering solutions tailored to transform your ideas into market-ready products
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative"
            >
              <div className={`relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-2 ${service.popular ? 'border-primary-200 bg-gradient-to-br from-primary-50 to-white' : 'border-gray-100 hover:border-primary-200'
                }`}>
                {/* Popular Badge */}
                {service.popular && (
                  <div className="absolute -top-3 left-6 bg-primary-600 text-white px-4 py-1 rounded-full text-sm font-semibold">
                    Most Popular
                  </div>
                )}

                {/* Icon */}
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-xl mb-6 ${service.popular ? 'bg-primary-600 text-white' : 'bg-primary-100 text-primary-600 group-hover:bg-primary-600 group-hover:text-white'
                  } transition-colors duration-300`}>
                  {service.icon}
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-600 mb-6">
                  {service.description}
                </p>

                {/* Features */}
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-sm text-gray-600">
                      <CheckCircle className="w-4 h-4 text-accent-500 mr-2 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* Timeline and Pricing */}
                <div className="flex justify-between items-center mb-6 text-sm">
                  <div className="bg-primary-50 text-primary-700 px-3 py-1 rounded-full font-medium">
                    {service.timeline}
                  </div>
                  <div className="text-gray-900 font-semibold">
                    {service.startingPrice}
                  </div>
                </div>

                {/* CTA */}
                {/* <Link href="/quote" className="group/btn w-full bg-gray-50 hover:bg-primary-600 hover:text-white text-primary-600 font-semibold py-3 px-4 rounded-lg transition-all duration-300 flex items-center justify-center">
                  Get Quote
                  <ArrowRight className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                </Link> */}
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
          className="text-center mt-16"
        >
          <div className="bg-gradient-to-r from-primary-600 to-accent-500 rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">
              Ready to Start Your Project?
            </h3>
            <p className="text-primary-100 mb-6 max-w-2xl mx-auto">
              Get a free consultation and detailed project proposal within 24 hours
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/quote" className="bg-white text-primary-600 hover:bg-gray-100 font-semibold py-3 px-8 rounded-lg transition-colors text-center">
                Get Free Quote
              </Link>
              <Link href="/contact" className="border-2 border-white text-white hover:bg-white hover:text-primary-600 font-semibold py-3 px-8 rounded-lg transition-colors text-center">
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