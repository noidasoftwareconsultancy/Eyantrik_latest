import { Metadata } from 'next'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Contact from '@/components/Contact'
import FloatingCTA from '@/components/FloatingCTA'
import { Phone, Mail, Clock, Zap } from 'lucide-react'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Contact Yantrik | Get Your Free Engineering Consultation',
  description: 'Contact Yantrik for your engineering needs. Get a free consultation and project assessment. Multiple ways to reach our expert team.',
}

export default function ContactPage() {
  return (
    <main className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-br from-blue-50 via-white to-green-50 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800">
        <div className="container-custom">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 px-4 py-2 rounded-full mb-6">
              <Zap className="w-4 h-4" />
              <span className="text-sm font-semibold">Contact Us</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-6">
              Let's Start Your <span className="gradient-text">Project</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
              Ready to transform your ideas into reality? Get in touch with our engineering experts 
              for a free consultation and project assessment.
            </p>
            
            {/* Quick Contact Options */}
            <div className="grid sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
                <Phone className="w-8 h-8 text-blue-600 dark:text-blue-400 mx-auto mb-4" />
                <h3 className="font-bold text-gray-900 dark:text-white mb-2">Call Us</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">+91 971-155-6664</p>
              </div>
              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
                <Mail className="w-8 h-8 text-blue-600 dark:text-blue-400 mx-auto mb-4" />
                <h3 className="font-bold text-gray-900 dark:text-white mb-2">Email Us</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">sales@eyantrik.com</p>
              </div>
              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
                <Clock className="w-8 h-8 text-blue-600 dark:text-blue-400 mx-auto mb-4" />
                <h3 className="font-bold text-gray-900 dark:text-white mb-2">Response Time</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">Within 24 hours</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Contact />
      <Footer />
      <FloatingCTA />
    </main>
  )
}
