import { Metadata } from 'next'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Contact from '@/components/Contact'
import FloatingCTA from '@/components/FloatingCTA'
import { CheckCircle, Users, Award, Clock, Target } from 'lucide-react'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Engineering ManPower Services | Yantrik - Skilled Engineering Teams',
  description: 'Professional engineering manpower services. Skilled engineers, project teams, and flexible engagement models for your engineering needs.',
}

export default function EngineeringManpowerPage() {
  const services = [
    {
      icon: <Users className="w-8 h-8" />,
      title: 'Skilled Engineers',
      description: 'Experienced engineers across all disciplines and specializations'
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: 'Project Teams',
      description: 'Complete project teams with complementary skills and expertise'
    },
    {
      icon: <Clock className="w-8 h-8" />,
      title: 'Flexible Engagement',
      description: 'Short-term, long-term, and project-based engagement models'
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: 'Quality Assurance',
      description: 'Rigorous vetting process ensures top-quality engineering talent'
    }
  ]

  const expertise = [
    'Mechanical Engineers',
    'Electrical Engineers',
    'Software Engineers',
    'Design Engineers',
    'Project Managers',
    'Quality Engineers',
    'Test Engineers',
    'Systems Engineers'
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
                Engineering <span className="gradient-text">ManPower</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                Access skilled engineering professionals and complete project teams. 
                Scale your engineering capabilities with our flexible manpower solutions.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/quote" className="btn-primary">
                  Find Engineers
                </Link>
                <Link href="/contact" className="btn-secondary">
                  Discuss Requirements
                </Link>
              </div>
            </div>
            <div className="bg-gradient-to-br from-primary-500 to-accent-500 rounded-2xl p-8">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-white">
                <h3 className="text-2xl font-bold mb-6">Our Network</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span>Available Engineers</span>
                    <span className="text-2xl font-bold text-accent-300">500+</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Specializations</span>
                    <span className="text-2xl font-bold text-accent-300">15+</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Average Experience</span>
                    <span className="text-2xl font-bold text-accent-300">8+ Years</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Success Rate</span>
                    <span className="text-2xl font-bold text-accent-300">95%</span>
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
              ManPower Services
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Flexible engineering talent solutions for your business needs.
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

      {/* Expertise Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Available Expertise
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Access to skilled professionals across all engineering disciplines.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {expertise.map((role, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-lg text-center">
                <CheckCircle className="w-8 h-8 text-primary-600 mx-auto mb-4" />
                <h3 className="font-semibold text-gray-900">{role}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-primary-600 to-accent-500 text-white">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Need Engineering Talent?
          </h2>
          <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
            Scale your engineering capabilities with our skilled professionals and project teams.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/quote" className="bg-white text-primary-600 hover:bg-gray-100 font-semibold py-3 px-8 rounded-lg transition-colors">
              Find Engineers Now
            </Link>
            <Link href="/solutions" className="border-2 border-white text-white hover:bg-white hover:text-primary-600 font-semibold py-3 px-8 rounded-lg transition-colors">
              View All Solutions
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