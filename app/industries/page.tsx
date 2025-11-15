import { Metadata } from 'next'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Industries from '@/components/Industries'
import Contact from '@/components/Contact'
import FloatingCTA from '@/components/FloatingCTA'
import { Zap } from 'lucide-react'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Industries We Serve | Yantrik - Engineering Solutions Across Sectors',
  description: 'Specialized engineering solutions for automotive, aerospace, manufacturing, healthcare, and more. Proven expertise across diverse industries.',
}

export default function IndustriesPage() {
  return (
    <main className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-br from-blue-50 via-white to-green-50 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800">
        <div className="container-custom">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 px-4 py-2 rounded-full mb-6">
              <Zap className="w-4 h-4" />
              <span className="text-sm font-semibold">Industries</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-6">
              Industries We <span className="gradient-text">Serve</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
              Delivering specialized engineering solutions across diverse industries 
              with deep domain expertise and proven track records.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/quote" className="btn-primary text-center">
                Start Your Project
              </Link>
              <Link href="/services" className="btn-secondary text-center">
                View Case Studies
              </Link>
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
