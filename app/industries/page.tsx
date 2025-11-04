import { Metadata } from 'next'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Industries from '@/components/Industries'
import Contact from '@/components/Contact'
import FloatingCTA from '@/components/FloatingCTA'

export const metadata: Metadata = {
  title: 'Industries We Serve | Yantrik - Engineering Solutions Across Sectors',
  description: 'Specialized engineering solutions for automotive, aerospace, manufacturing, healthcare, and more. Proven expertise across diverse industries.',
}

export default function IndustriesPage() {
  return (
    <main className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-br from-primary-50 via-white to-accent-50">
        <div className="container-custom">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Industries We <span className="gradient-text">Serve</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              Delivering specialized engineering solutions across diverse industries 
              with deep domain expertise and proven track records.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="btn-primary">
                Explore Industries
              </button>
              <button className="btn-secondary">
                View Case Studies
              </button>
            </div>
          </div>
        </div>
      </section>

      <Industries />
      <Contact />
      <Footer />
      <FloatingCTA />
    </main>
  )
}