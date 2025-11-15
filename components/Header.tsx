'use client'

import { useState, useEffect, useRef } from 'react'
import { Menu, X, ChevronDown, Phone, ArrowRight } from 'lucide-react'
import Link from 'next/link'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)
  const headerRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setActiveDropdown(null)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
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
          category: 'Value Services',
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

  const handleLinkClick = () => {
    setIsMenuOpen(false)
    setActiveDropdown(null)
  }

  return (
    <header 
      ref={headerRef}
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/95 dark:bg-gray-900/95 backdrop-blur-lg shadow-lg' 
          : 'bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm'
      }`}
    >
      <nav className="container-custom">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-green-500 rounded-xl flex items-center justify-center shadow-lg">
              <span className="text-white font-bold text-xl">Y</span>
            </div>
            <div>
              <div className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-green-500 bg-clip-text text-transparent">
                YANTRIK
              </div>
              <div className="text-xs text-gray-500 dark:text-gray-400 -mt-1">Engineering Excellence</div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navigation.map((item) => (
              <div key={item.name} className="relative group">
                {item.dropdown ? (
                  <div>
                    <button
                      className="flex items-center text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 font-medium transition-colors py-2"
                      onMouseEnter={() => setActiveDropdown(item.name)}
                      onClick={() => setActiveDropdown(activeDropdown === item.name ? null : item.name)}
                    >
                      {item.name}
                      <ChevronDown className={`ml-1 w-4 h-4 transition-transform ${
                        activeDropdown === item.name ? 'rotate-180' : ''
                      }`} />
                    </button>
                    
                    {activeDropdown === item.name && (
                      <div
                        className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 w-[800px] max-w-[90vw] bg-white dark:bg-gray-800 shadow-2xl rounded-2xl border border-gray-100 dark:border-gray-700 z-50"
                        onMouseLeave={() => setActiveDropdown(null)}
                      >
                        <div className="p-8">
                          <div className="grid grid-cols-3 gap-8">
                            {item.dropdown.map((category, idx) => (
                              <div key={idx}>
                                <h3 className="text-sm font-bold text-blue-600 dark:text-blue-400 mb-4 uppercase tracking-wide">
                                  {category.category}
                                </h3>
                                <ul className="space-y-2">
                                  {category.items.map((subItem, subIdx) => (
                                    <li key={subIdx}>
                                      <Link
                                        href={subItem.href}
                                        className="block text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 py-2 px-3 rounded-lg hover:bg-blue-50 dark:hover:bg-gray-700 transition-all group"
                                        onClick={() => setActiveDropdown(null)}
                                      >
                                        <span className="flex items-center justify-between">
                                          {subItem.name}
                                          <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                                        </span>
                                      </Link>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    href={item.href}
                    className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 font-medium transition-colors"
                  >
                    {item.name}
                  </Link>
                )}
              </div>
            ))}
            
            {/* CTA Buttons */}
            <div className="flex items-center gap-3">
              <Link 
                href="/contact" 
                className="flex items-center text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 font-medium transition-colors"
              >
                <Phone className="w-4 h-4 mr-2" />
                Call
              </Link>
              <Link 
                href="/quote" 
                className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold px-6 py-2.5 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center"
              >
                Free Quote
                <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 p-2"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 max-h-[70vh] overflow-y-auto">
            <div className="px-4 py-4 space-y-2">
              {navigation.map((item) => (
                <div key={item.name}>
                  {item.dropdown ? (
                    <div>
                      <button
                        onClick={() => setActiveDropdown(activeDropdown === item.name ? null : item.name)}
                        className="flex items-center justify-between w-full px-4 py-3 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg font-medium"
                      >
                        {item.name}
                        <ChevronDown className={`w-4 h-4 transition-transform ${
                          activeDropdown === item.name ? 'rotate-180' : ''
                        }`} />
                      </button>
                      {activeDropdown === item.name && (
                        <div className="pl-4 mt-2 space-y-1">
                          {item.dropdown.map((category, idx) => (
                            <div key={idx} className="py-2">
                              <h4 className="text-xs font-bold text-blue-600 dark:text-blue-400 mb-2 uppercase">
                                {category.category}
                              </h4>
                              {category.items.map((subItem, subIdx) => (
                                <Link
                                  key={subIdx}
                                  href={subItem.href}
                                  className="block px-4 py-2 text-sm text-gray-600 dark:text-gray-300 hover:bg-blue-50 dark:hover:bg-gray-700 rounded-lg"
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
                      className="block px-4 py-3 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg font-medium"
                      onClick={handleLinkClick}
                    >
                      {item.name}
                    </Link>
                  )}
                </div>
              ))}
              
              {/* Mobile CTA */}
              <div className="pt-4 space-y-3">
                <Link 
                  href="/quote" 
                  className="block w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white text-center font-bold py-3 px-6 rounded-xl"
                  onClick={handleLinkClick}
                >
                  Get Free Quote
                </Link>
                <Link 
                  href="/contact" 
                  className="flex items-center justify-center w-full border-2 border-blue-600 text-blue-600 dark:text-blue-400 dark:border-blue-400 font-bold py-3 px-6 rounded-xl"
                  onClick={handleLinkClick}
                >
                  <Phone className="w-4 h-4 mr-2" />
                  Call: +91-971-155-6664
                </Link>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}

export default Header
