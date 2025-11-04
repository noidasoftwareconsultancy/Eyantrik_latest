'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { 
  MessageSquare, 
  FileText, 
  Cog, 
  TestTube, 
  Rocket,
  CheckCircle,
  ArrowRight
} from 'lucide-react'

const ProcessSteps = () => {
  const steps = [
    {
      icon: <MessageSquare className="w-8 h-8" />,
      title: 'Discovery & Consultation',
      description: 'We understand your vision, requirements, and business goals through detailed consultation.',
      duration: '1-2 Days',
      deliverables: ['Project Brief', 'Technical Requirements', 'Timeline & Budget']
    },
    {
      icon: <FileText className="w-8 h-8" />,
      title: 'Design & Planning',
      description: 'Our experts create detailed designs, specifications, and project roadmap.',
      duration: '3-7 Days',
      deliverables: ['CAD Designs', 'Technical Specs', 'Project Plan']
    },
    {
      icon: <Cog className="w-8 h-8" />,
      title: 'Development & Engineering',
      description: 'We bring your ideas to life with precision engineering and development.',
      duration: '2-8 Weeks',
      deliverables: ['Prototypes', 'Engineering Models', 'Progress Reports']
    },
    {
      icon: <TestTube className="w-8 h-8" />,
      title: 'Testing & Validation',
      description: 'Rigorous testing ensures quality, performance, and compliance standards.',
      duration: '1-2 Weeks',
      deliverables: ['Test Reports', 'Quality Certificates', 'Performance Data']
    },
    {
      icon: <Rocket className="w-8 h-8" />,
      title: 'Delivery & Support',
      description: 'Final delivery with comprehensive documentation and ongoing support.',
      duration: '1-3 Days',
      deliverables: ['Final Product', 'Documentation', '6-Month Support']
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
            Our Proven 5-Step Process
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From concept to completion, we follow a structured approach that ensures quality, 
            transparency, and timely delivery of your engineering projects.
          </p>
        </motion.div>

        {/* Process Steps */}
        <div className="relative">
          {/* Connection Line */}
          <div className="hidden lg:block absolute top-20 left-0 right-0 h-0.5 bg-gradient-to-r from-primary-200 via-primary-400 to-primary-200"></div>
          
          <div className="grid lg:grid-cols-3 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100">
                  {/* Step Number */}
                  <div className="absolute -top-4 left-6 bg-primary-600 text-white w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold">
                    {index + 1}
                  </div>

                  {/* Icon */}
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 text-primary-600 rounded-xl mb-4 mt-2">
                    {step.icon}
                  </div>

                  {/* Content */}
                  <h3 className="text-lg font-bold text-gray-900 mb-3">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 mb-4 text-sm leading-relaxed">
                    {step.description}
                  </p>

                  {/* Duration */}
                  <div className="flex items-center mb-4">
                    <div className="bg-accent-100 text-accent-700 px-3 py-1 rounded-full text-xs font-semibold">
                      {step.duration}
                    </div>
                  </div>

                  {/* Deliverables */}
                  <div className="space-y-2">
                    <h4 className="text-sm font-semibold text-gray-900">Key Deliverables:</h4>
                    <ul className="space-y-1">
                      {step.deliverables.map((deliverable, deliverableIndex) => (
                        <li key={deliverableIndex} className="flex items-center text-xs text-gray-600">
                          <CheckCircle className="w-3 h-3 text-accent-500 mr-2 flex-shrink-0" />
                          {deliverable}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Arrow for mobile */}
                {/* {index < steps.length - 1 && (
                  <div className="lg:hidden flex justify-center mt-4 mb-4">
                    <ArrowRight className="w-6 h-6 text-primary-400" />
                  </div>
                )} */}
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="bg-gradient-to-r from-primary-600 to-accent-500 rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">
              Ready to Start Your Engineering Journey?
            </h3>
            <p className="text-primary-100 mb-6 max-w-2xl mx-auto">
              Let's discuss your project requirements and create a customized roadmap for success.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" className="bg-white text-primary-600 hover:bg-gray-100 font-semibold py-3 px-8 rounded-lg transition-colors text-center">
                Start Discovery Call
              </Link>
              <Link href="/about" className="border-2 border-white text-white hover:bg-white hover:text-primary-600 font-semibold py-3 px-8 rounded-lg transition-colors text-center">
                View Case Studies
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default ProcessSteps