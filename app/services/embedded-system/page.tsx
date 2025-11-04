import { Metadata } from 'next'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Contact from '@/components/Contact'
import FloatingCTA from '@/components/FloatingCTA'
import { CheckCircle, Cpu, Wifi, Shield, Zap } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Embedded Systems Development | Yantrik - IoT & Automation Solutions',
  description: 'Custom embedded systems development for IoT, automation, and smart device applications. PCB design, firmware development, and system integration.',
}

export default function EmbeddedSystemPage() {
  const services = [
    {
      icon: <Cpu className="w-8 h-8" />,
      title: 'PCB Design & Layout',
      description: 'Custom PCB design with optimal performance and manufacturability'
    },
    {
      icon: <Wifi className="w-8 h-8" />,
      title: 'IoT Integration',
      description: 'Seamless connectivity solutions for Internet of Things applications'
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: 'Firmware Development',
      description: 'Robust firmware solutions for reliable system operation'
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: 'Power Management',
      description: 'Efficient power solutions for extended battery life'
    }
  ]

  const technologies = [
    'ARM Cortex Microcontrollers',
    'ESP32/ESP8266 WiFi Modules',
    'Bluetooth & BLE',
    'LoRaWAN & Sigfox',
    'Sensor Integration',
    'Real-time Operating Systems',
    'Cloud Connectivity',
    'Edge Computing'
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
                Embedded Systems <span className="gradient-text">Excellence</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                Custom embedded solutions that power the next generation of smart devices, 
                IoT applications, and automation systems with cutting-edge technology.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="btn-primary">
                  Start Your Project
                </button>
                <button className="btn-secondary">
                  View Portfolio
                </button>
              </div>
            </div>
            <div className="bg-gradient-to-br from-primary-500 to-accent-500 rounded-2xl p-8">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-white">
                <h3 className="text-2xl font-bold mb-6">Our Expertise</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span>Embedded Projects</span>
                    <span className="text-2xl font-bold text-accent-300">180+</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>IoT Deployments</span>
                    <span className="text-2xl font-bold text-accent-300">50+</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Years Experience</span>
                    <span className="text-2xl font-bold text-accent-300">12+</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Success Rate</span>
                    <span className="text-2xl font-bold text-accent-300">98%</span>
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
              Embedded Systems Services
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive embedded solutions from concept to deployment.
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

      {/* Technologies Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Technologies We Master
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Cutting-edge technologies for modern embedded systems.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {technologies.map((tech, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-lg text-center">
                <CheckCircle className="w-8 h-8 text-primary-600 mx-auto mb-4" />
                <h3 className="font-semibold text-gray-900">{tech}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-primary-600 to-accent-500 text-white">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Build Smart Solutions?
          </h2>
          <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
            Transform your ideas into intelligent embedded systems with our expert team.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-primary-600 hover:bg-gray-100 font-semibold py-3 px-8 rounded-lg transition-colors">
              Start Development
            </button>
            <button className="border-2 border-white text-white hover:bg-white hover:text-primary-600 font-semibold py-3 px-8 rounded-lg transition-colors">
              Technical Consultation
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