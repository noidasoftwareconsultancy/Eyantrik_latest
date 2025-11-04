import { Metadata } from 'next'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Contact from '@/components/Contact'
import FloatingCTA from '@/components/FloatingCTA'
import { CheckCircle, Heart, Shield, Award, Microscope } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Medical Device Engineering | Yantrik - Healthcare Technology Solutions',
  description: 'Specialized medical device engineering services including design, development, testing, and FDA compliance for healthcare technology innovations.',
}

export default function MedicalDevicesPage() {
  const services = [
    {
      icon: <Heart className="w-8 h-8" />,
      title: 'Medical Device Design',
      description: 'User-centered design for medical devices and healthcare equipment'
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: 'Regulatory Compliance',
      description: 'FDA, CE marking, and international medical device regulations'
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: 'Quality Management',
      description: 'ISO 13485 compliant quality management systems'
    },
    {
      icon: <Microscope className="w-8 h-8" />,
      title: 'Clinical Testing',
      description: 'Comprehensive testing and validation for medical applications'
    }
  ]

  const expertise = [
    'Diagnostic Equipment',
    'Surgical Instruments',
    'Patient Monitoring Systems',
    'Therapeutic Devices',
    'Wearable Health Tech',
    'Implantable Devices',
    'Laboratory Equipment',
    'Telemedicine Solutions'
  ]

  const compliance = [
    'FDA 510(k) Submissions',
    'ISO 13485 Quality Systems',
    'IEC 62304 Software Lifecycle',
    'ISO 14971 Risk Management',
    'IEC 60601 Safety Standards',
    'HIPAA Compliance',
    'Clinical Evaluation',
    'Post-Market Surveillance'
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
                Medical Device <span className="gradient-text">Innovation</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                Transforming healthcare through innovative medical device engineering. 
                From concept to FDA approval, we deliver life-changing medical technologies.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="btn-primary">
                  Explore Solutions
                </button>
                <button className="btn-secondary">
                  Regulatory Guidance
                </button>
              </div>
            </div>
            <div className="bg-gradient-to-br from-primary-500 to-accent-500 rounded-2xl p-8">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-white">
                <h3 className="text-2xl font-bold mb-6">Healthcare Impact</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span>Medical Devices Developed</span>
                    <span className="text-2xl font-bold text-accent-300">60+</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>FDA Approvals</span>
                    <span className="text-2xl font-bold text-accent-300">25+</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Healthcare Partners</span>
                    <span className="text-2xl font-bold text-accent-300">15+</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Lives Impacted</span>
                    <span className="text-2xl font-bold text-accent-300">100K+</span>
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
              Medical Device Engineering Services
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive solutions for medical device development and commercialization.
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
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Device Categories</h2>
              <div className="grid md:grid-cols-2 gap-4">
                {expertise.map((area, index) => (
                  <div key={index} className="bg-white rounded-xl p-4 shadow-lg">
                    <CheckCircle className="w-5 h-5 text-primary-600 mb-2" />
                    <h3 className="font-semibold text-gray-900">{area}</h3>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Regulatory Compliance</h2>
              <div className="grid md:grid-cols-2 gap-4">
                {compliance.map((item, index) => (
                  <div key={index} className="bg-white rounded-xl p-4 shadow-lg">
                    <Shield className="w-5 h-5 text-accent-600 mb-2" />
                    <h3 className="font-semibold text-gray-900">{item}</h3>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Success Story */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="bg-gradient-to-r from-primary-600 to-accent-500 rounded-3xl p-12 text-white">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold mb-6">Success Story: Cardiac Monitor</h2>
                <p className="text-xl text-primary-100 mb-8">
                  We developed a portable cardiac monitoring device that achieved FDA approval 
                  in just 6 months, helping patients monitor their heart health remotely.
                </p>
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <div className="text-3xl font-bold text-accent-300 mb-2">6 Months</div>
                    <div className="text-primary-100">FDA Approval Time</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-accent-300 mb-2">95%</div>
                    <div className="text-primary-100">Accuracy Rate</div>
                  </div>
                </div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8">
                <h3 className="text-xl font-bold mb-6">Key Achievements</h3>
                <ul className="space-y-3">
                  <li className="flex items-center">
                    <CheckCircle className="w-5 h-5 mr-3 text-accent-300" />
                    FDA 510(k) clearance obtained
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-5 h-5 mr-3 text-accent-300" />
                    Clinical validation completed
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-5 h-5 mr-3 text-accent-300" />
                    Wireless connectivity integrated
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-5 h-5 mr-3 text-accent-300" />
                    User-friendly mobile app
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Ready to Advance Healthcare Technology?
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Partner with medical device engineering experts who understand regulatory requirements and patient needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="btn-primary">
              Start Your Device Project
            </button>
            <button className="btn-secondary">
              Regulatory Consultation
            </button>
          </div>
        </div>
      </section>

      <Contact />
      <Footer />
      <FloatingCTA />
    </main>
  )
}