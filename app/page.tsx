import Header from '@/components/Header'
import Hero from '@/components/Hero'
import Services from '@/components/Services'
import ProcessSteps from '@/components/ProcessSteps'
import CaseStudies from '@/components/CaseStudies'
import Industries from '@/components/Industries'
import Testimonials from '@/components/Testimonials'
import FAQ from '@/components/FAQ'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'
import FloatingCTA from '@/components/FloatingCTA'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <Services />
      <ProcessSteps />
      <CaseStudies />
      <Industries />
      <Testimonials />
      <FAQ />
      <Contact />
      <Footer />
      <FloatingCTA />
    </main>
  )
}