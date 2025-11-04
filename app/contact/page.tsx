import { Metadata } from 'next'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Contact from '@/components/Contact'
import FloatingCTA from '@/components/FloatingCTA'

export const metadata: Metadata = {
  title: 'Contact Yantrik | Get Your Free Engineering Consultation',
  description: 'Contact Yantrik for your engineering needs. Get a free consultation and project assessment. Multiple ways to reach our expert team.',
}

export default function ContactPage() {
  return (
    <main className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-br from-primary-50 via-white to-accent-50">
        <div className="container-custom">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Let's Start Your <span className="gradient-text">Project</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              Ready to transform your ideas into reality? Get in touch with our engineering experts 
              for a free consultation and project assessment.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="btn-primary">
                Get Free Consultation
              </button>
              <button className="btn-secondary">
                Call Now: +91 971-155-6664
              </button>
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