'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { 
  Car, 
  Plane, 
  Factory, 
  Zap, 
  Heart, 
  Cpu,
  Building,
  Truck
} from 'lucide-react'

const Industries = () => {
  const industries = [
    {
      icon: <Car className="w-12 h-12" />,
      title: 'Automotive',
      description: 'Advanced automotive solutions and components',
      projects: '150+ Projects'
    },
    {
      icon: <Plane className="w-12 h-12" />,
      title: 'Aerospace',
      description: 'Precision aerospace engineering and manufacturing',
      projects: '75+ Projects'
    },
    {
      icon: <Factory className="w-12 h-12" />,
      title: 'Manufacturing',
      description: 'Industrial automation and process optimization',
      projects: '200+ Projects'
    },
    {
      icon: <Zap className="w-12 h-12" />,
      title: 'Energy',
      description: 'Renewable energy and power systems',
      projects: '90+ Projects'
    },
    {
      icon: <Heart className="w-12 h-12" />,
      title: 'Medical Devices',
      description: 'Healthcare technology and medical equipment',
      projects: '60+ Projects'
    },
    {
      icon: <Cpu className="w-12 h-12" />,
      title: 'Electronics',
      description: 'Consumer and industrial electronics',
      projects: '180+ Projects'
    },
    {
      icon: <Building className="w-12 h-12" />,
      title: 'Construction',
      description: 'Building systems and infrastructure',
      projects: '120+ Projects'
    },
    {
      icon: <Truck className="w-12 h-12" />,
      title: 'Logistics',
      description: 'Supply chain and transportation solutions',
      projects: '85+ Projects'
    }
  ]

  return (
    <section id="industries" className="section-padding bg-gray-50">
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
            Industries We Facilitate
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Delivering specialized engineering solutions across diverse industries with proven expertise
          </p>
        </motion.div>

        {/* Industries Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8">
          {industries.map((industry, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group"
            >
              <div className="bg-white rounded-2xl p-6 text-center shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 hover:border-primary-200">
                {/* Icon */}
                <div className="inline-flex items-center justify-center w-20 h-20 bg-primary-100 text-primary-600 rounded-2xl mb-4 group-hover:bg-primary-600 group-hover:text-white transition-colors duration-300">
                  {industry.icon}
                </div>

                {/* Content */}
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  {industry.title}
                </h3>
                <p className="text-gray-600 text-sm mb-3">
                  {industry.description}
                </p>
                <div className="text-primary-600 font-semibold text-sm">
                  {industry.projects}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-20"
        >
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-3xl md:text-4xl font-bold text-primary-600 mb-2">500+</div>
                <div className="text-gray-600">Projects Completed</div>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-bold text-primary-600 mb-2">8+</div>
                <div className="text-gray-600">Industries Served</div>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-bold text-primary-600 mb-2">98%</div>
                <div className="text-gray-600">Client Satisfaction</div>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-bold text-primary-600 mb-2">15+</div>
                <div className="text-gray-600">Years Experience</div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            Don't See Your Industry?
          </h3>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            We work with businesses across all sectors. Contact us to discuss your specific industry requirements.
          </p>
          <Link href="/contact" className="btn-primary text-center">
            Discuss Your Project
          </Link>
        </motion.div>
      </div>
    </section>
  )
}

export default Industries