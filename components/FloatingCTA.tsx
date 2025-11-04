'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Phone, MessageCircle, X, ArrowRight } from 'lucide-react'

const FloatingCTA = () => {
  const [isVisible, setIsVisible] = useState(false)
  const [isExpanded, setIsExpanded] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      // Show after scrolling 500px
      setIsVisible(window.scrollY > 500)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const toggleExpanded = () => {
    setIsExpanded(!isExpanded)
  }

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 20 }}
          className="fixed bottom-6 right-6 z-50"
        >
          <div className="relative">
            {/* Expanded Panel */}
            <AnimatePresence>
              {isExpanded && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9, y: 10 }}
                  className="absolute bottom-16 right-0 bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-6 w-80 border border-gray-200 dark:border-gray-700"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="font-bold text-gray-900 dark:text-gray-100 mb-1">Need Help?</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-300">Get instant support from our experts</p>
                    </div>
                    <button
                      onClick={toggleExpanded}
                      className="text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="space-y-3">
                    <a href="tel:+15551234567" className="w-full flex items-center justify-between bg-primary-50 dark:bg-primary-900/20 hover:bg-primary-100 dark:hover:bg-primary-800/30 text-primary-700 dark:text-primary-300 p-3 rounded-lg transition-colors group">
                      <div className="flex items-center">
                        <Phone className="w-4 h-4 mr-3" />
                        <span className="font-medium">Call Now</span>
                      </div>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </a>

                    <a href="/contact" className="w-full flex items-center justify-between bg-accent-50 dark:bg-accent-900/20 hover:bg-accent-100 dark:hover:bg-accent-800/30 text-accent-700 dark:text-accent-300 p-3 rounded-lg transition-colors group">
                      <div className="flex items-center">
                        <MessageCircle className="w-4 h-4 mr-3" />
                        <span className="font-medium">Get Quote</span>
                      </div>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </a>

                    <div className="pt-3 border-t border-gray-200">
                      <p className="text-xs text-gray-500 text-center">
                        Average response time: 2 minutes
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Main Button */}
            <motion.button
              onClick={toggleExpanded}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-r from-primary-600 to-accent-500 text-white p-4 rounded-full shadow-2xl hover:shadow-3xl transition-all duration-300 relative overflow-hidden group"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-accent-500 to-primary-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="relative z-10 flex items-center">
                {isExpanded ? (
                  <X className="w-6 h-6" />
                ) : (
                  <>
                    <MessageCircle className="w-6 h-6 mr-2" />
                    <span className="font-semibold whitespace-nowrap">Get Help</span>
                  </>
                )}
              </div>
              
              {/* Pulse animation */}
              {!isExpanded && (
                <div className="absolute inset-0 rounded-full bg-primary-400 animate-ping opacity-20"></div>
              )}
            </motion.button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default FloatingCTA