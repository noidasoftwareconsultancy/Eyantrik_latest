'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { Plus, Minus, HelpCircle } from 'lucide-react'

const FAQ = () => {
  const [openFAQ, setOpenFAQ] = useState<number | null>(0)

  const faqs = [
    {
      question: 'How long does a typical engineering project take?',
      answer: 'Project timelines vary based on complexity and scope. Simple product designs can take 2-4 weeks, while complex systems may require 3-6 months. We provide detailed timelines during our initial consultation and keep you updated throughout the process.'
    },
    {
      question: 'What industries do you specialize in?',
      answer: 'We serve diverse industries including automotive, aerospace, manufacturing, energy, medical devices, electronics, construction, and logistics. Our team has specialized expertise across these sectors with proven track records in each.'
    },
    {
      question: 'Do you provide ongoing support after project completion?',
      answer: 'Yes! We offer comprehensive post-delivery support including 6 months of free technical support, maintenance services, updates, and modifications. We also provide training for your team and detailed documentation.'
    },
    {
      question: 'What is your pricing structure?',
      answer: 'Our pricing is project-based and depends on scope, complexity, and timeline. We offer transparent pricing with no hidden costs. After understanding your requirements, we provide a detailed quote with milestone-based payments.'
    },
    {
      question: 'Can you work with our existing team and systems?',
      answer: 'Absolutely! We excel at integrating with existing teams and systems. We can work as an extension of your team, collaborate with your engineers, and adapt to your existing workflows and tools.'
    },
    {
      question: 'What makes Yantrik different from other engineering firms?',
      answer: 'Our unique combination of technical expertise, industry experience, and client-focused approach sets us apart. We deliver 30% faster than industry average, maintain 98% client satisfaction, and provide end-to-end solutions from concept to market.'
    },
    {
      question: 'Do you handle regulatory compliance and certifications?',
      answer: 'Yes, we have extensive experience with regulatory compliance across industries. We handle FDA approvals for medical devices, automotive standards, aerospace certifications, and other industry-specific requirements.'
    },
    {
      question: 'What is included in your free consultation?',
      answer: 'Our free consultation includes project assessment, technical feasibility analysis, preliminary timeline and budget estimates, technology recommendations, and a detailed proposal. No obligations, just valuable insights for your project.'
    }
  ]

  const toggleFAQ = (index: number) => {
    setOpenFAQ(openFAQ === index ? null : index)
  }

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center bg-primary-100 text-primary-600 px-4 py-2 rounded-full mb-4">
            <HelpCircle className="w-4 h-4 mr-2" />
            <span className="text-sm font-medium">Frequently Asked Questions</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Got Questions? We Have Answers
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Find answers to common questions about our engineering services, processes, and partnerships.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          {/* FAQ Items */}
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-gray-50 rounded-2xl overflow-hidden"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full px-6 py-6 text-left flex items-center justify-between hover:bg-gray-100 transition-colors"
                >
                  <h3 className="text-lg font-semibold text-gray-900 pr-4">
                    {faq.question}
                  </h3>
                  <div className="flex-shrink-0">
                    {openFAQ === index ? (
                      <Minus className="w-5 h-5 text-primary-600" />
                    ) : (
                      <Plus className="w-5 h-5 text-primary-600" />
                    )}
                  </div>
                </button>
                
                <AnimatePresence>
                  {openFAQ === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6">
                        <p className="text-gray-600 leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>

          {/* Still Have Questions CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <div className="bg-gradient-to-r from-primary-50 to-accent-50 rounded-2xl p-8 border border-primary-100">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Still Have Questions?
              </h3>
              <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
                Can't find the answer you're looking for? Our engineering experts are here to help. 
                Get personalized answers to your specific questions.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/contact" className="btn-primary text-center">
                  Schedule Free Consultation
                </Link>
                <Link href="/contact" className="btn-secondary text-center">
                  Contact Support Team
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default FAQ