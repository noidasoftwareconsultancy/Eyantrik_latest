'use client'

import { useState, useEffect, useRef } from 'react'
import { Menu, X, ChevronDown, Phone, ArrowRight, Star, Shield } from 'lucide-react'
import Link from 'next/link'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)
  const headerRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Handle click outside dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setActiveDropdown(null)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  // Close dropdown on escape key
  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveDropdown(null)
        setIsMenuOpen(false)
      }
    }

    document.addEventListener('keydown', handleEscape)
    return () => document.removeEventListener('keydown', handleEscape)
  }, [])

  const navigation = [
    { name: 'Home', href: '/' },
    {
      name: 'Services',
      href: '/services',
      dropdown: [
        {
          category: 'Design & Development',
          items: [
            { name: 'Product Engineering', href: '/services/product-engineering' },
            { name: 'Product Design', href: '/services/product-design' },
            { name: 'CAE/FEA', href: '/services/cae-fea' },
            { name: 'Prototyping', href: '/services/prototyping' }
          ]
        },
        {
          category: 'Value Addition Services',
          items: [
            { name: 'Value Engineering', href: '/services/value-engineering' },
            { name: 'Product Optimization', href: '/services/product-optimization' },
            { name: 'Tear-Down Analysis', href: '/services/tear-down-analysis' },
            { name: 'Should Costing', href: '/services/should-costing' }
          ]
        },
        {
          category: 'Software & Electronics',
          items: [
            { name: 'Software Support', href: '/services/software-support' },
            { name: 'Embedded System', href: '/services/embedded-system' },
            { name: 'System Automation', href: '/services/system-automation' },
            { name: 'Web Development', href: '/services/web-development' }
          ]
        }
      ]
    },
    {
      name: 'Solutions',
      href: '/solutions',
      dropdown: [
        {
          category: 'Engineering Solutions',
          items: [
            { name: 'Manufacturing Cost Estimator', href: '/solutions/manufacturing-cost-estimator' },
            { name: 'Engineering ManPower', href: '/solutions/engineering-manpower' }
          ]
        },
        {
          category: 'Product Solutions',
          items: [
            { name: 'Electronic Catalogues', href: '/solutions/electronic-catalogues' },
            { name: 'Personal Protection Equipments', href: '/solutions/personal-protection-equipments' }
          ]
        }
      ]
    },
    {
      name: 'Industries',
      href: '/industries',
      dropdown: [
        {
          category: 'Transportation',
          items: [
            { name: 'Automotive', href: '/industries/automotive' },
            { name: 'Off-Highway', href: '/industries/off-highway' },
            { name: 'Construction Machinery', href: '/industries/construction-machinery' }
          ]
        },
        {
          category: 'Consumer & Medical',
          items: [
            { name: 'Consumer Goods', href: '/industries/consumer-goods' },
            { name: 'Medical Devices', href: '/industries/medical-devices' },
            { name: 'Manufacturing Sector', href: '/industries/manufacturing-sector' }
          ]
        },
        {
          category: 'Industrial',
          items: [
            { name: 'Industrial Products', href: '/industries/industrial-products' },
            { name: 'Oil & Gas', href: '/industries/oil-gas' },
            { name: 'Education', href: '/industries/education' }
          ]
        }
      ]
    },
    { name: 'About', href: '/about' },
    { name: 'Contact', href: '/contact' },
  ]

  const handleDropdownToggle = (name: string) => {
    setActiveDropdown(activeDropdown === name ? null : name)
  }

  // Close mobile menu when clicking on a link
  const handleLinkClick = () => {
    setIsMenuOpen(false)
    setActiveDropdown(null)
  }

  return (
    <>
      {/* Top Bar with Trust Signals */}
      {/* <div className="bg-primary-600 text-white py-2 text-sm">
        <div className="container-custom">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-2">
                <Shield className="w-4 h-4" />
                <span>ISO 9001:2015 Certified</span>
              </div>
              <div className="flex items-center space-x-2">
                <Star className="w-4 h-4" />
                <span>500+ Projects Delivered</span>
              </div>
            </div>
            <div className="hidden md:flex items-center space-x-2">
              <Phone className="w-4 h-4" />
              <span>+91-971-155-6664</span>
            </div>
          </div>
        </div>
      </div> */}

      <header 
        ref={headerRef}
        className={`fixed w-full z-50 transition-all duration-300 ${
          isScrolled ? 'bg-white/95 dark:bg-gray-900/95 backdrop-blur-md shadow-lg' : 'bg-white/90 backdrop-blur-sm'
        }`}
      >
        <nav className="container-custom">
          <div className="flex justify-between items-center py-4">
            {/* Enhanced Logo */}
            <div className="flex items-center">
              <Link href="/" className="flex items-center space-x-3 group">
                <div className="w-10 h-10 bg-gradient-to-r from-primary-600 to-accent-500 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-lg">Y</span>
                </div>
                <div>
                  <div className="text-2xl font-bold text-primary-600 dark:text-primary-400 group-hover:text-primary-700 transition-colors">
                    YANTRIK
                  </div>
                  <div className="text-xs text-gray-500 -mt-1">Engineering Excellence</div>
                </div>
              </Link>
            </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-6">
            {navigation.map((item) => (
              <div key={item.name} className="relative group">
                {item.dropdown ? (
                  <div>
                    <button
                      className="flex items-center text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 font-medium transition-colors duration-200 py-2"
                      onMouseEnter={() => setActiveDropdown(item.name)}
                      onClick={(e) => {
                        e.preventDefault()
                        e.stopPropagation()
                        setActiveDropdown(activeDropdown === item.name ? null : item.name)
                      }}
                      type="button"
                    >
                      {item.name}
                      <ChevronDown className={`ml-1 w-4 h-4 transition-transform duration-200 ${
                        activeDropdown === item.name ? 'rotate-180' : ''
                      }`} />
                    </button>
                    
                    {/* Dropdown Menu */}
                    {activeDropdown === item.name && (
                      <div
                        className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 w-[800px] max-w-[90vw] bg-white dark:bg-gray-800 shadow-2xl rounded-2xl border border-gray-100 dark:border-gray-700 z-50 animate-in fade-in slide-in-from-top-2 duration-200"
                        style={{
                          left: 'clamp(-400px, 50%, calc(100vw - 800px))',
                          transform: 'translateX(-50%)'
                        }}
                        onMouseLeave={() => setActiveDropdown(null)}
                        onClick={(e) => e.stopPropagation()}
                      >
                        <div className="p-8">
                          <div className="grid grid-cols-3 gap-8">
                            {item.dropdown.map((category, categoryIndex) => (
                              <div key={categoryIndex} className="group">
                                <h3 className="text-lg font-semibold text-primary-600 dark:text-primary-400 mb-4 flex items-center">
                                  {category.category}
                                  <div className="ml-2 w-2 h-2 bg-accent-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                </h3>
                                <ul className="space-y-3">
                                  {category.items.map((subItem, subIndex) => (
                                    <li key={subIndex}>
                                      <Link
                                        href={subItem.href}
                                        className="text-gray-600 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 transition-all duration-200 flex items-center py-2 px-3 rounded-lg hover:bg-primary-50 dark:hover:bg-gray-700 group"
                                        onClick={() => setActiveDropdown(null)}
                                      >
                                        <span>{subItem.name}</span>
                                        <ArrowRight className="ml-auto w-4 h-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                                      </Link>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            ))}
                          </div>
                          
                          {/* CTA Section in Dropdown */}
                          <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-600">
                            <div className="bg-gradient-to-r from-primary-50 to-accent-50 dark:from-gray-700 dark:to-gray-600 rounded-xl p-6">
                              <div className="flex items-center justify-between">
                                <div>
                                  <h4 className="font-semibold text-gray-900 dark:text-white mb-1">
                                    Need Expert Consultation?
                                  </h4>
                                  <p className="text-sm text-gray-600 dark:text-gray-300">
                                    Get personalized recommendations for your project
                                  </p>
                                </div>
                                <Link 
                                  href="/contact" 
                                  className="btn-primary text-sm px-4 py-2 whitespace-nowrap"
                                  onClick={() => setActiveDropdown(null)}
                                >
                                  Talk to Expert
                                </Link>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    href={item.href}
                    className="text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 font-medium transition-colors duration-200"
                  >
                    {item.name}
                  </Link>
                )}
              </div>
            ))}
            {/* Enhanced CTA Buttons */}
            <div className="flex items-center space-x-3">
              <Link 
                href="/contact" 
                className="hidden md:flex items-center text-gray-700 dark:text-gray-300 hover:text-primary-600 font-medium transition-colors"
              >
                <Phone className="w-4 h-4 mr-2" />
                Call Now
              </Link>
              <Link 
                href="/quote" 
                className="btn-primary relative group overflow-hidden"
              >
                <span className="relative z-10 flex items-center">
                  Free Quote
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-accent-500 to-primary-700 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </Link>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 hover:text-primary-600"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 max-h-[70vh] overflow-y-auto">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {navigation.map((item) => (
                <div key={item.name}>
                  {item.dropdown ? (
                    <div>
                      <button
                        onClick={(e) => {
                          e.preventDefault()
                          e.stopPropagation()
                          handleDropdownToggle(item.name)
                        }}
                        className="flex items-center justify-between w-full px-3 py-2 text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 font-medium transition-colors duration-200"
                        type="button"
                      >
                        {item.name}
                        <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${
                          activeDropdown === item.name ? 'rotate-180' : ''
                        }`} />
                      </button>
                      {activeDropdown === item.name && (
                        <div className="pl-6 space-y-1 animate-in slide-in-from-top-2 duration-200">
                          {item.dropdown.map((category, categoryIndex) => (
                            <div key={categoryIndex} className="py-2">
                              <h4 className="text-sm font-semibold text-primary-600 dark:text-primary-400 mb-2">
                                {category.category}
                              </h4>
                              {category.items.map((subItem, subIndex) => (
                                <Link
                                  key={subIndex}
                                  href={subItem.href}
                                  className="block px-3 py-1 text-sm text-gray-600 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors duration-200"
                                  onClick={handleLinkClick}
                                >
                                  {subItem.name}
                                </Link>
                              ))}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ) : (
                    <Link
                      href={item.href}
                      className="block px-3 py-2 text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 font-medium transition-colors duration-200"
                      onClick={handleLinkClick}
                    >
                      {item.name}
                    </Link>
                  )}
                </div>
              ))}
              {/* Mobile CTA Section */}
              <div className="px-3 py-4 space-y-3 border-t border-gray-200 dark:border-gray-600 mt-4">
                <div className="bg-primary-50 dark:bg-gray-700 rounded-lg p-4 text-center">
                  <div className="flex items-center justify-center space-x-2 mb-2">
                    <Shield className="w-4 h-4 text-primary-600" />
                    <span className="text-sm font-medium text-primary-600 dark:text-primary-400">
                      ISO Certified • 500+ Projects
                    </span>
                  </div>
                  <Link href="/quote" className="btn-primary w-full relative block text-center group">
                    <span className="relative z-10 flex items-center justify-center">
                      Get Free Quote
                      <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </Link>
                </div>
                <Link 
                  href="/contact" 
                  className="flex items-center justify-center space-x-2 w-full py-3 text-primary-600 dark:text-primary-400 font-medium border border-primary-200 dark:border-primary-700 rounded-lg hover:bg-primary-50 dark:hover:bg-gray-700 transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call: +91-971-155-6664</span>
                </Link>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
    </>
  )
}

export default Header