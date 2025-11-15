import { Metadata } from 'next'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Services from '@/components/Services'
import ProcessSteps from '@/components/ProcessSteps'
import CaseStudies from '@/components/CaseStudies'
import Contact from '@/components/Contact'
import FloatingCTA from '@/components/FloatingCTA'
import { Zap } from 'lucide-react'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Engineering Services | Yantrik - Complete Engineering Solutions',
  description: 'Comprehensive engineering services including product development, design, optimization, and automation. Transform your ideas into market-ready solutions.',
}

export default function ServicesPage() {
  return (
    <main className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-br from-blue-50 via-white to-green-50 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800">
        <div className="container-custom">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 px-4 py-2 rounded-full mb-6">
              <Zap className="w-4 h-4" />
              <span className="text-sm font-semibold">Our Services</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-6">
              Complete Engineering <span className="gradient-text">Solutions</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
              From concept to market launch, we provide comprehensive engineering services 
              that transform your ideas into successful products.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/quote" className="btn-primary text-center">
                Get Free Quote
              </Link>
              <Link href="/contact" className="btn-secondary text-center">
                Schedule Consultation
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Services />
      <ProcessSteps />
      <CaseStudies />
      <Contact />
      <Footer />
      <FloatingCTA />
    </main>
  )
}
