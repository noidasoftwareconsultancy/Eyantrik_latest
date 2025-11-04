'use client'

import { useState } from 'react'
import { Metadata } from 'next'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import FloatingCTA from '@/components/FloatingCTA'
import { useForm } from 'react-hook-form'
import { CheckCircle, ArrowRight, Clock, DollarSign, Users } from 'lucide-react'

interface QuoteFormData {
  name: string
  email: string
  company: string
  phone: string
  projectType: string
  industry: string
  timeline: string
  budget: string
  description: string
  requirements: string[]
}

export default function QuotePage() {
  const [currentStep, setCurrentStep] = useState(1)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const { register, handleSubmit, formState: { errors }, watch } = useForm<QuoteFormData>()

  const onSubmit = async (data: QuoteFormData) => {
    console.log('Quote form submitted:', data)
    setIsSubmitted(true)
  }

  const projectTypes = [
    'Product Engineering',
    'Value Engineering',
    'Embedded Systems',
    'Product Optimization',
    'System Automation',
    'Software Support',
    'Other'
  ]

  const industries = [
    'Automotive',
    'Aerospace',
    'Manufacturing',
    'Medical Devices',
    'Consumer Goods',
    'Electronics',
    'Energy',
    'Other'
  ]

  const timelines = [
    'Less than 1 month',
    '1-3 months',
    '3-6 months',
    '6-12 months',
    'More than 1 year'
  ]

  const budgets = [
    'Under $10,000',
    '$10,000 - $50,000',
    '$50,000 - $100,000',
    '$100,000 - $500,000',
    'Over $500,000'
  ]

  const requirements = [
    'CAD Design & Modeling',
    'Prototyping',
    'Testing & Validation',
    'Manufacturing Support',
    'Documentation',
    'Compliance & Certification',
    'Project Management',
    'Ongoing Support'
  ]

  if (isSubmitted) {
    return (
      <main className="min-h-screen">
        <Header />
        <section className="pt-24 pb-16 bg-gradient-to-br from-primary-50 via-white to-accent-50 min-h-screen flex items-center">
          <div className="container-custom">
            <div className="max-w-2xl mx-auto text-center">
              <div className="w-20 h-20 bg-accent-500 rounded-full flex items-center justify-center mx-auto mb-8">
                <CheckCircle className="w-10 h-10 text-white" />
              </div>
              <h1 className="text-4xl font-bold text-gray-900 mb-6">
                Thank You for Your Quote Request!
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                We've received your project details and our engineering experts will review your requirements. 
                You'll receive a detailed quote within 24 hours.
              </p>
              <div className="bg-white rounded-2xl p-8 shadow-lg">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">What Happens Next?</h3>
                <div className="space-y-4 text-left">
                  <div className="flex items-start">
                    <div className="w-8 h-8 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center mr-4 mt-1 text-sm font-bold">1</div>
                    <div>
                      <h4 className="font-semibold text-gray-900">Review & Analysis</h4>
                      <p className="text-gray-600">Our team reviews your requirements and conducts initial feasibility analysis.</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="w-8 h-8 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center mr-4 mt-1 text-sm font-bold">2</div>
                    <div>
                      <h4 className="font-semibold text-gray-900">Detailed Quote</h4>
                      <p className="text-gray-600">You'll receive a comprehensive quote with timeline, pricing, and deliverables.</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="w-8 h-8 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center mr-4 mt-1 text-sm font-bold">3</div>
                    <div>
                      <h4 className="font-semibold text-gray-900">Consultation Call</h4>
                      <p className="text-gray-600">We'll schedule a call to discuss your project in detail and answer any questions.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <Footer />
      </main>
    )
  }

  return (
    <main className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-br from-primary-50 via-white to-accent-50">
        <div className="container-custom">
          <div className="text-center max-w-4xl mx-auto mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Get Your Free <span className="gradient-text">Project Quote</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              Tell us about your project and receive a detailed quote within 24 hours. 
              No obligations, just valuable insights for your engineering needs.
            </p>
            
            {/* Benefits */}
            <div className="grid md:grid-cols-3 gap-6 mb-12">
              <div className="bg-white rounded-xl p-6 shadow-lg">
                <Clock className="w-8 h-8 text-primary-600 mx-auto mb-4" />
                <h3 className="font-semibold text-gray-900 mb-2">24-Hour Response</h3>
                <p className="text-gray-600 text-sm">Get your detailed quote within one business day</p>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-lg">
                <DollarSign className="w-8 h-8 text-primary-600 mx-auto mb-4" />
                <h3 className="font-semibold text-gray-900 mb-2">Transparent Pricing</h3>
                <p className="text-gray-600 text-sm">No hidden costs, clear breakdown of all expenses</p>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-lg">
                <Users className="w-8 h-8 text-primary-600 mx-auto mb-4" />
                <h3 className="font-semibold text-gray-900 mb-2">Expert Consultation</h3>
                <p className="text-gray-600 text-sm">Free consultation call with our engineering experts</p>
              </div>
            </div>
          </div>

          {/* Quote Form */}
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-2xl shadow-2xl p-8">
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
                {/* Step 1: Basic Information */}
                <div className="space-y-6">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">Project Information</h2>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Full Name *
                      </label>
                      <input
                        {...register('name', { required: 'Name is required' })}
                        type="text"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                        placeholder="John Doe"
                      />
                      {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Email Address *
                      </label>
                      <input
                        {...register('email', { 
                          required: 'Email is required',
                          pattern: {
                            value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                            message: 'Invalid email address'
                          }
                        })}
                        type="email"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                        placeholder="john@company.com"
                      />
                      {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Company Name
                      </label>
                      <input
                        {...register('company')}
                        type="text"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                        placeholder="Your Company"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Phone Number
                      </label>
                      <input
                        {...register('phone')}
                        type="tel"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                        placeholder="+91 971-155-6664"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Project Type *
                      </label>
                      <select
                        {...register('projectType', { required: 'Please select a project type' })}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                      >
                        <option value="">Select project type</option>
                        {projectTypes.map((type) => (
                          <option key={type} value={type}>{type}</option>
                        ))}
                      </select>
                      {errors.projectType && <p className="text-red-500 text-sm mt-1">{errors.projectType.message}</p>}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Industry
                      </label>
                      <select
                        {...register('industry')}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                      >
                        <option value="">Select industry</option>
                        {industries.map((industry) => (
                          <option key={industry} value={industry}>{industry}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Timeline
                      </label>
                      <select
                        {...register('timeline')}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                      >
                        <option value="">Select timeline</option>
                        {timelines.map((timeline) => (
                          <option key={timeline} value={timeline}>{timeline}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Budget Range
                      </label>
                      <select
                        {...register('budget')}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                      >
                        <option value="">Select budget range</option>
                        {budgets.map((budget) => (
                          <option key={budget} value={budget}>{budget}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Project Description *
                    </label>
                    <textarea
                      {...register('description', { required: 'Please describe your project' })}
                      rows={4}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none resize-none"
                      placeholder="Describe your project requirements, goals, and any specific challenges you're facing..."
                    />
                    {errors.description && <p className="text-red-500 text-sm mt-1">{errors.description.message}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-4">
                      Required Services (Select all that apply)
                    </label>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-3">
                      {requirements.map((requirement) => (
                        <label key={requirement} className="flex items-center">
                          <input
                            {...register('requirements')}
                            type="checkbox"
                            value={requirement}
                            className="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                          />
                          <span className="ml-2 text-sm text-gray-700">{requirement}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex justify-center">
                  <button
                    type="submit"
                    className="btn-primary text-lg px-12 py-4"
                  >
                    Get My Free Quote
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <FloatingCTA />
    </main>
  )
}