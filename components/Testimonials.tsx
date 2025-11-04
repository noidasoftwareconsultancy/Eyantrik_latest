'use client'

import { motion } from 'framer-motion'
import { Star, Quote, ArrowLeft, ArrowRight } from 'lucide-react'
import { useState } from 'react'

const Testimonials = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0)

  const testimonials = [
    {
      name: 'Sarah Johnson',
      position: 'CTO',
      company: 'TechFlow Industries',
      image: '/api/placeholder/80/80',
      rating: 5,
      text: 'Yantrik transformed our product concept into a market-ready solution in just 8 weeks. Their attention to detail and engineering expertise exceeded our expectations. The ROI has been phenomenal.',
      project: 'IoT Manufacturing System',
      result: '40% cost reduction, 60% faster production'
    },
    {
      name: 'Michael Chen',
      position: 'Founder & CEO',
      company: 'GreenTech Solutions',
      image: '/api/placeholder/80/80',
      rating: 5,
      text: 'Working with Yantrik was a game-changer for our startup. They not only delivered exceptional engineering solutions but also provided valuable business insights that helped us secure Series A funding.',
      project: 'Renewable Energy Controller',
      result: '$2M funding raised, 25% market share'
    },
    {
      name: 'Dr. Emily Rodriguez',
      position: 'Head of R&D',
      company: 'MedDevice Corp',
      image: '/api/placeholder/80/80',
      rating: 5,
      text: 'The precision and compliance standards maintained by Yantrik are outstanding. They helped us navigate complex FDA requirements while delivering a cutting-edge medical device on time and within budget.',
      project: 'Cardiac Monitoring Device',
      result: 'FDA approval in 6 months, 95% accuracy'
    },
    {
      name: 'James Wilson',
      position: 'VP Engineering',
      company: 'AutoTech Dynamics',
      image: '/api/placeholder/80/80',
      rating: 5,
      text: 'Yantrik\'s automotive expertise is unmatched. They optimized our existing design, reducing manufacturing costs by 30% while improving performance. Their team feels like an extension of our own.',
      project: 'Electric Vehicle Components',
      result: '30% cost reduction, 20% performance boost'
    }
  ]

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section className="section-padding bg-gray-900 text-white overflow-hidden">
      <div className="container-custom">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            What Our Clients Say
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Don't just take our word for it. Here's what industry leaders say about working with Yantrik.
          </p>
        </motion.div>

        {/* Main Testimonial */}
        <div className="relative max-w-4xl mx-auto">
          <motion.div
            key={currentTestimonial}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.5 }}
            className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 md:p-12"
          >
            {/* Quote Icon */}
            <Quote className="w-12 h-12 text-primary-400 mb-6" />

            {/* Testimonial Text */}
            <blockquote className="text-xl md:text-2xl leading-relaxed mb-8 text-gray-100">
              "{testimonials[currentTestimonial].text}"
            </blockquote>

            {/* Project Details */}
            <div className="bg-primary-600/20 rounded-lg p-4 mb-8">
              <h4 className="font-semibold text-primary-300 mb-2">Project: {testimonials[currentTestimonial].project}</h4>
              <p className="text-accent-300 font-medium">Results: {testimonials[currentTestimonial].result}</p>
            </div>

            {/* Author Info */}
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-accent-500 rounded-full flex items-center justify-center text-white font-bold text-xl mr-4">
                  {testimonials[currentTestimonial].name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <h4 className="font-semibold text-lg">{testimonials[currentTestimonial].name}</h4>
                  <p className="text-gray-300">{testimonials[currentTestimonial].position}</p>
                  <p className="text-primary-400 font-medium">{testimonials[currentTestimonial].company}</p>
                </div>
              </div>

              {/* Rating */}
              <div className="flex items-center">
                {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                ))}
              </div>
            </div>
          </motion.div>

          {/* Navigation */}
          <div className="flex justify-center items-center mt-8 space-x-4">
            <button
              onClick={prevTestimonial}
              className="p-3 bg-white/10 hover:bg-white/20 rounded-full transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>

            {/* Dots */}
            <div className="flex space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTestimonial(index)}
                  className={`w-3 h-3 rounded-full transition-colors ${
                    index === currentTestimonial ? 'bg-primary-500' : 'bg-white/30'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={nextTestimonial}
              className="p-3 bg-white/10 hover:bg-white/20 rounded-full transition-colors"
            >
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-20"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl md:text-4xl font-bold text-primary-400 mb-2">98%</div>
              <div className="text-gray-300">Client Satisfaction</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-primary-400 mb-2">500+</div>
              <div className="text-gray-300">Projects Delivered</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-primary-400 mb-2">15+</div>
              <div className="text-gray-300">Years Experience</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-primary-400 mb-2">24h</div>
              <div className="text-gray-300">Response Time</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Testimonials