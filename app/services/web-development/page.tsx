import { Metadata } from 'next'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Contact from '@/components/Contact'
import FloatingCTA from '@/components/FloatingCTA'
import { CheckCircle, Code, Smartphone, Globe, Zap } from 'lucide-react'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Web Development Services | Yantrik - Custom Web Solutions',
  description: 'Professional web development services for engineering companies. Custom websites, web applications, and digital solutions.',
}

export default function WebDevelopmentPage() {
  const services = [
    {
      icon: <Globe className="w-8 h-8" />,
      title: 'Custom Websites',
      description: 'Professional websites tailored for engineering companies'
    },
    {
      icon: <Code className="w-8 h-8" />,
      title: 'Web Applications',
      description: 'Complex web applications for engineering workflows'
    },
    {
      icon: <Smartphone className="w-8 h-8" />,
      title: 'Responsive Design',
      description: 'Mobile-first design that works on all devices'
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: 'Performance Optimization',
      description: 'Fast, optimized websites for better user experience'
    }
  ]

  return (
    <main className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-br from-primary-50 via-white to-accent-50">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Web Development <span className="gradient-text">Excellence</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                Professional web development services designed specifically for engineering companies. 
                Create powerful digital experiences that showcase your expertise.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/quote" className="btn-primary">
                  Start Web Project
                </Link>
                <Link href="/contact" className="btn-secondary">
                  Web Consultation
                </Link>
              </div>
            </div>
            <div className="bg-gradient-to-br from-primary-500 to-accent-500 rounded-2xl p-8">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-white">
                <h3 className="text-2xl font-bold mb-6">Web Solutions</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span>Websites Delivered</span>
                    <span className="text-2xl font-bold text-accent-300">100+</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Average Load Time</span>
                    <span className="text-2xl font-bold text-accent-300">&lt; 3s</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Mobile Optimization</span>
                    <span className="text-2xl font-bold text-accent-300">100%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Client Satisfaction</span>
                    <span className="text-2xl font-bold text-accent-300">96%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Web Development Services
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive web solutions for modern engineering businesses.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <div key={index} className="bg-gray-50 rounded-2xl p-8 text-center hover:shadow-lg transition-shadow">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 text-primary-600 rounded-full mb-6">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{service.title}</h3>
                <p className="text-gray-600">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-primary-600 to-accent-500 text-white">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Build Your Web Presence?
          </h2>
          <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
            Create a powerful digital presence that showcases your engineering expertise.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/quote" className="bg-white text-primary-600 hover:bg-gray-100 font-semibold py-3 px-8 rounded-lg transition-colors">
              Start Web Project
            </Link>
            <Link href="/services/software-support" className="border-2 border-white text-white hover:bg-white hover:text-primary-600 font-semibold py-3 px-8 rounded-lg transition-colors">
              Software Support
            </Link>
          </div>
        </div>
      </section>

      <Contact />
      <Footer />
      <FloatingCTA />
    </main>
  )
}