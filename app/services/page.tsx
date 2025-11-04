import { Metadata } from 'next'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Services from '@/components/Services'
import ProcessSteps from '@/components/ProcessSteps'
import CaseStudies from '@/components/CaseStudies'
import Contact from '@/components/Contact'
import FloatingCTA from '@/components/FloatingCTA'

export const metadata: Metadata = {
  title: 'Engineering Services | Yantrik - Complete Engineering Solutions',
  description: 'Comprehensive engineering services including product development, design, optimization, and automation. Transform your ideas into market-ready solutions.',
}

export default function ServicesPage() {
  return (
    <main className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-br from-primary-50 via-white to-accent-50">
        <div className="container-custom">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Complete Engineering <span className="gradient-text">Solutions</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              From concept to market launch, we provide comprehensive engineering services 
              that transform your ideas into successful products.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="btn-primary">
                Explore Our Services
              </button>
              <button className="btn-secondary">
                Schedule Consultation
              </button>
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