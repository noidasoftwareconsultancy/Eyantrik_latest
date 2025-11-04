'use client'

import React, { useState, useEffect } from 'react'
import { ArrowRight, Play, Star, Users, Award, Clock, Target, Settings, Cog, Zap, TrendingUp } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'

const Hero = () => {
  const [currentWordIndex, setCurrentWordIndex] = useState(0)
  const [isVisible, setIsVisible] = useState(true)

  const rotatingWords = ['Ideas', 'Concepts', 'Visions', 'Dreams', 'Innovations']

  useEffect(() => {
    const interval = setInterval(() => {
      setIsVisible(false)
      setTimeout(() => {
        setCurrentWordIndex((prev) => (prev + 1) % rotatingWords.length)
        setIsVisible(true)
      }, 300)
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  const trustIndicators = [
    { icon: React.createElement(Users, { className: "w-5 h-5" }), text: '500+ Happy Clients' },
    { icon: React.createElement(Award, { className: "w-5 h-5" }), text: 'ISO 9001 Certified' },
    { icon: React.createElement(Clock, { className: "w-5 h-5" }), text: '15+ Years Experience' },
    { icon: React.createElement(Star, { className: "w-5 h-5" }), text: '4.9/5 Star Rating' }
  ]

  const stats = [
    { number: '500+', label: 'Projects Delivered', icon: React.createElement(Target, { className: "w-6 h-6" }) },
    { number: '98%', label: 'Client Satisfaction', icon: React.createElement(Star, { className: "w-6 h-6" }) },
    { number: '15+', label: 'Years Experience', icon: React.createElement(Award, { className: "w-6 h-6" }) },
    { number: '24h', label: 'Response Time', icon: React.createElement(Clock, { className: "w-6 h-6" }) }
  ]

  // Mechanical pattern SVGs
  const mechanicalPatterns = {
    gears: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23374151' fill-opacity='0.03'%3E%3Cpath d='M40 40m-20 0a20 20 0 1 1 40 0a20 20 0 1 1 -40 0M40 30l5 5-5 5-5-5zM40 50l5 5-5 5-5-5zM30 40l5-5 5 5-5 5zM50 40l5-5 5 5-5 5z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,

    blueprint: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' stroke='%23374151' stroke-width='0.5' stroke-opacity='0.1'%3E%3Cpath d='M10 10h80v80H10z'/%3E%3Cpath d='M20 20h60v60H20z'/%3E%3Cpath d='M30 30h40v40H30z'/%3E%3Cline x1='10' y1='50' x2='90' y2='50'/%3E%3Cline x1='50' y1='10' x2='50' y2='90'/%3E%3Ccircle cx='50' cy='50' r='15'/%3E%3C/g%3E%3C/svg%3E")`,

    technical: `url("data:image/svg+xml,%3Csvg width='120' height='120' viewBox='0 0 120 120' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' stroke='%23374151' stroke-width='0.3' stroke-opacity='0.08'%3E%3Cpath d='M20 20L100 20L100 100L20 100Z'/%3E%3Cpath d='M30 30L90 30L90 90L30 90Z'/%3E%3Cline x1='20' y1='60' x2='100' y2='60'/%3E%3Cline x1='60' y1='20' x2='60' y2='100'/%3E%3Ccircle cx='60' cy='60' r='20'/%3E%3Cpath d='M40 40L80 40L80 80L40 80Z'/%3E%3C/g%3E%3C/svg%3E")`
  }

  return (
    React.createElement('section', {
      id: "home",
      className: "relative min-h-screen flex items-center bg-white dark:bg-gray-900 overflow-hidden pt-20"
    },
      // Mechanical Background Elements
      React.createElement('div', { className: "absolute inset-0" },
        // Main technical blueprint pattern
        React.createElement('div', {
          className: "absolute inset-0",
          style: {
            backgroundImage: mechanicalPatterns.blueprint,
            backgroundSize: '100px 100px',
            backgroundPosition: '0 0'
          }
        }),

        // Gear pattern overlay
        React.createElement('div', {
          className: "absolute inset-0",
          style: {
            backgroundImage: mechanicalPatterns.gears,
            backgroundSize: '80px 80px',
            backgroundPosition: '40px 40px'
          }
        }),

        // Technical drawing grid
        React.createElement('div', {
          className: "absolute inset-0",
          style: {
            backgroundImage: mechanicalPatterns.technical,
            backgroundSize: '120px 120px',
            backgroundPosition: '60px 60px'
          }
        }),

        // Subtle gradient overlay for depth
        React.createElement('div', { className: "absolute inset-0 bg-gradient-to-br from-gray-50/50 via-transparent to-gray-100/30 dark:from-gray-800/30 dark:via-transparent dark:to-gray-700/20" }),

        // Animated mechanical elements
        React.createElement(motion.div, {
          animate: {
            rotate: 360
          },
          transition: {
            duration: 30,
            repeat: Infinity,
            ease: "linear"
          },
          className: "absolute top-1/4 right-1/4 w-16 h-16 opacity-10 dark:opacity-5"
        },
          React.createElement(Settings, { className: "w-full h-full text-gray-600 dark:text-gray-400" })
        ),

        React.createElement(motion.div, {
          animate: {
            rotate: -360
          },
          transition: {
            duration: 25,
            repeat: Infinity,
            ease: "linear"
          },
          className: "absolute bottom-1/3 left-1/4 w-12 h-12 opacity-10 dark:opacity-5"
        },
          React.createElement(Cog, { className: "w-full h-full text-gray-600 dark:text-gray-400" })
        ),

        React.createElement(motion.div, {
          animate: {
            rotate: 360
          },
          transition: {
            duration: 40,
            repeat: Infinity,
            ease: "linear"
          },
          className: "absolute top-2/3 right-1/3 w-8 h-8 opacity-8 dark:opacity-4"
        },
          React.createElement(Target, { className: "w-full h-full text-gray-500 dark:text-gray-500" })
        )
      ),

      // Main Content Container
      React.createElement('div', { className: "container-custom relative z-10" },
        React.createElement('div', { className: "grid lg:grid-cols-2 gap-12 items-center" },
          // Left Content
          React.createElement(motion.div, {
            initial: { opacity: 0, x: -50 },
            animate: { opacity: 1, x: 0 },
            transition: { duration: 0.8 },
            className: "space-y-8"
          },
            // Simple Trust Badge
            React.createElement(motion.div, {
              initial: { opacity: 0, scale: 0.8 },
              animate: { opacity: 1, scale: 1 },
              transition: { duration: 0.5, delay: 0.2 },
              className: "inline-flex items-center bg-gray-100 dark:bg-gray-800 rounded-full px-6 py-3 border border-gray-200 dark:border-gray-700"
            },
              React.createElement('span', { className: "text-sm font-medium text-gray-700 dark:text-gray-300 mr-3" }, "Trusted by 500+ companies"),
              React.createElement('div', { className: "flex" },
                [...Array(5)].map((_, i) =>
                  React.createElement(Star, { key: i, className: "w-3 h-3 text-gray-600 dark:text-gray-400 fill-current" })
                )
              )
            ),

            // Clean Main Headline
            React.createElement('div', { className: "space-y-6" },
              React.createElement(motion.h1, {
                initial: { opacity: 0, y: 20 },
                animate: { opacity: 1, y: 0 },
                transition: { duration: 0.8, delay: 0.3 },
                className: "text-4xl md:text-6xl lg:text-7xl font-bold text-gray-700 dark:text-gray-100 leading-tight"
              },
                "We Convert ",
                React.createElement(AnimatePresence, { mode: "wait" },
                  React.createElement(motion.span, {
                    key: currentWordIndex,
                    initial: { opacity: 0, y: 20 },
                    animate: { opacity: isVisible ? 1 : 0, y: isVisible ? 0 : -20 },
                    exit: { opacity: 0, y: -20 },
                    transition: { duration: 0.3 },
                    className: "bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent inline-block font-bold"
                  }, rotatingWords[currentWordIndex])
                ),
                " Into ",
                React.createElement('span', { className: "text-gray-700 dark:text-gray-100" }, "Reality")
              ),

              React.createElement(motion.p, {
                initial: { opacity: 0, y: 20 },
                animate: { opacity: 1, y: 0 },
                transition: { duration: 0.8, delay: 0.5 },
                className: "text-xl md:text-2xl text-gray-600 dark:text-gray-400 leading-relaxed max-w-2xl"
              },
                "Transform your vision into market-ready products with our comprehensive engineering services. From concept to manufacturing, we deliver excellence at every step."
              )
            ),

            // Enhanced Benefits List
            // React.createElement('div', { className: "space-y-4" },
            //   benefits.map((benefit, index) =>
            //     React.createElement(motion.div, {
            //       key: index,
            //       initial: { opacity: 0, x: -20 },
            //       animate: { opacity: 1, x: 0 },
            //       transition: { duration: 0.5, delay: 0.7 + index * 0.1 },
            //       className: "flex items-center bg-white/60 dark:bg-gray-800/60 backdrop-blur-sm rounded-xl p-4 shadow-sm hover:shadow-md transition-all duration-300 group"
            //     },
            //       React.createElement('div', { className: "flex-shrink-0 w-10 h-10 bg-gradient-to-r from-primary-500 to-accent-500 rounded-lg flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300" },
            //         benefit.icon
            //       ),
            //       React.createElement('span', { className: "text-gray-700 dark:text-gray-300 font-medium" }, benefit.text)
            //     )
            //   )
            // ),

            // Simple CTA Section
            React.createElement(motion.div, {
              initial: { opacity: 0, y: 20 },
              animate: { opacity: 1, y: 0 },
              transition: { duration: 0.8, delay: 1 },
              className: "space-y-8"
            },
              React.createElement('div', { className: "flex flex-col sm:flex-row gap-4" },
                React.createElement(Link, {
                  href: "/quote",
                  className: "btn-primary px-8 py-4 rounded-lg font-semibold inline-flex items-center justify-center transition-colors duration-300 group"
                },
                  "Get Free Quote Now",
                  React.createElement(ArrowRight, { className: "ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" })
                ),
                React.createElement(Link, {
                  href: "/about",
                  className: "border border-blue-400 dark:border-blue-600 text-blue-700 dark:text-blue-300 hover:bg-blue-500 hover:text-white dark:hover:bg-blue-800 px-8 py-4 rounded-lg font-semibold inline-flex items-center justify-center transition-colors duration-300 group"
                },
                  React.createElement(Play, { className: "mr-2 w-5 h-5" }),
                  "Watch Success Stories"
                )
              ),

              // Urgency Indicator
              // React.createElement('div', { className: "flex items-center justify-center sm:justify-start" },
              //   React.createElement('div', { className: "flex items-center bg-gradient-to-r from-red-50 to-orange-50 dark:from-red-900/20 dark:to-orange-900/20 rounded-full px-4 py-2 border border-red-200 dark:border-red-800" },
              //     React.createElement('div', { className: "w-2 h-2 bg-red-500 rounded-full animate-pulse mr-2" }),
              //     React.createElement('span', { className: "text-sm font-medium text-red-700 dark:text-red-300" }, "Limited time: Free consultation this month")
              //   )
              // ),

              // Enhanced Email Capture
              // React.createElement('div', { className: "bg-gradient-to-r from-white/90 to-white/80 dark:from-gray-800/90 dark:to-gray-800/80 backdrop-blur-md rounded-2xl p-8 shadow-xl border border-white/20 dark:border-gray-700/20" },
              //   React.createElement('div', { className: "text-center mb-6" },
              //     React.createElement('div', { className: "inline-flex items-center bg-gradient-to-r from-primary-500 to-accent-500 text-white rounded-full px-4 py-1 text-sm font-semibold mb-3" },
              //       React.createElement(Zap, { className: "w-4 h-4 mr-1" }),
              //       "FREE Assessment"
              //     ),
              //     React.createElement('h3', { className: "text-xl font-bold text-gray-900 dark:text-gray-100 mb-2" },
              //       "Get Your Project Assessment in 24 Hours"
              //     ),
              //     React.createElement('p', { className: "text-sm text-gray-600 dark:text-gray-300" },
              //       "Join 500+ companies who transformed their ideas with us • No commitment required"
              //     )
              //   ),
              //   React.createElement('form', { onSubmit: handleSubmit, className: "space-y-4" },
              //     React.createElement('div', { className: "flex flex-col sm:flex-row gap-3" },
              //       React.createElement('input', {
              //         type: "email",
              //         value: email,
              //         onChange: (e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value),
              //         placeholder: "Enter your business email",
              //         className: "flex-1 px-5 py-4 border-2 border-gray-200 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 transition-all duration-300",
              //         required: true
              //       }),
              //       React.createElement('button', {
              //         type: "submit",
              //         disabled: isSubmitting,
              //         className: "bg-gradient-to-r from-accent-500 to-accent-600 hover:from-accent-600 hover:to-accent-700 disabled:opacity-50 text-white px-8 py-4 rounded-xl font-bold transition-all duration-300 whitespace-nowrap shadow-lg hover:shadow-xl transform hover:scale-105"
              //       },
              //         isSubmitting ? 
              //           React.createElement('div', { className: "flex items-center" },
              //             React.createElement('div', { className: "w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" }),
              //             "Sending..."
              //           ) : 
              //           "Get Assessment"
              //       )
              //     ),
              //     React.createElement('div', { className: "flex items-center justify-center text-xs text-gray-500 dark:text-gray-400 space-x-4" },
              //       React.createElement('div', { className: "flex items-center" },
              //         React.createElement(CheckCircle, { className: "w-3 h-3 mr-1 text-green-500" }),
              //         "No spam"
              //       ),
              //       React.createElement('div', { className: "flex items-center" },
              //         React.createElement(Clock, { className: "w-3 h-3 mr-1 text-blue-500" }),
              //         "2-hour response"
              //       ),
              //       React.createElement('div', { className: "flex items-center" },
              //         React.createElement(Shield, { className: "w-3 h-3 mr-1 text-purple-500" }),
              //         "100% secure"
              //       )
              //     )
              //   )
              // ),

              // Simple Trust Indicators
              React.createElement('div', { className: "grid grid-cols-2 lg:grid-cols-4 gap-4" },
                trustIndicators.map((indicator, index) =>
                  React.createElement(motion.div, {
                    key: index,
                    initial: { opacity: 0, y: 20 },
                    animate: { opacity: 1, y: 0 },
                    transition: { duration: 0.5, delay: 1.2 + index * 0.1 },
                    className: "flex items-center text-sm"
                  },
                    React.createElement('div', { className: "text-gray-600 dark:text-gray-400 mr-3" },
                      indicator.icon
                    ),
                    React.createElement('span', { className: "text-gray-700 dark:text-gray-300 font-medium" }, indicator.text)
                  )
                )
              )
            )
          ),

          // Clean Right Content - Mechanical Dashboard
          React.createElement(motion.div, {
            initial: { opacity: 0, x: 50 },
            animate: { opacity: 1, x: 0 },
            transition: { duration: 0.8, delay: 0.4 },
            className: "relative"
          },
            React.createElement('div', { className: "relative" },
              // Main Mechanical Dashboard
              React.createElement('div', { className: "bg-gray-900 dark:bg-gray-100 rounded-2xl p-8 shadow-xl border border-gray-200 dark:border-gray-800" },
                React.createElement('div', { className: "space-y-6" },
                  // Header with mechanical theme
                  React.createElement('div', { className: "flex items-center justify-between" },
                    React.createElement('div', { className: "flex items-center space-x-3" },
                      React.createElement('div', { className: "w-12 h-12 bg-gray-800 dark:bg-gray-200 rounded-xl flex items-center justify-center" },
                        React.createElement(Settings, { className: "w-6 h-6 text-gray-300 dark:text-gray-700" })
                      ),
                      React.createElement('div', {},
                        React.createElement('div', { className: "text-white dark:text-gray-900 font-bold text-lg" }, "Engineering Dashboard"),
                        React.createElement('div', { className: "text-gray-400 dark:text-gray-600 text-sm" }, "Real-time Project Status")
                      )
                    ),
                    React.createElement('div', { className: "flex space-x-2" },
                      React.createElement('div', { className: "w-3 h-3 bg-green-500 rounded-full" }),
                      React.createElement('div', { className: "w-3 h-3 bg-gray-400 rounded-full" }),
                      React.createElement('div', { className: "w-3 h-3 bg-gray-400 rounded-full" })
                    )
                  ),

                  // Progress Bars with mechanical styling
                  React.createElement('div', { className: "space-y-4" },
                    React.createElement('div', {},
                      React.createElement('div', { className: "flex justify-between text-gray-300 dark:text-gray-700 text-sm mb-2" },
                        React.createElement('span', {}, "Product Design"),
                        React.createElement('span', {}, "85%")
                      ),
                      React.createElement('div', { className: "w-full bg-gray-700 dark:bg-gray-300 rounded-full h-2" },
                        React.createElement(motion.div, {
                          initial: { width: 0 },
                          animate: { width: '85%' },
                          transition: { duration: 2, delay: 1 },
                          className: "bg-gray-500 dark:bg-gray-600 h-2 rounded-full"
                        })
                      )
                    ),
                    React.createElement('div', {},
                      React.createElement('div', { className: "flex justify-between text-gray-300 dark:text-gray-700 text-sm mb-2" },
                        React.createElement('span', {}, "Prototyping"),
                        React.createElement('span', {}, "92%")
                      ),
                      React.createElement('div', { className: "w-full bg-gray-700 dark:bg-gray-300 rounded-full h-2" },
                        React.createElement(motion.div, {
                          initial: { width: 0 },
                          animate: { width: '92%' },
                          transition: { duration: 2, delay: 1.2 },
                          className: "bg-gray-500 dark:bg-gray-600 h-2 rounded-full"
                        })
                      )
                    ),
                    React.createElement('div', {},
                      React.createElement('div', { className: "flex justify-between text-gray-300 dark:text-gray-700 text-sm mb-2" },
                        React.createElement('span', {}, "Testing & Validation"),
                        React.createElement('span', {}, "78%")
                      ),
                      React.createElement('div', { className: "w-full bg-gray-700 dark:bg-gray-300 rounded-full h-2" },
                        React.createElement(motion.div, {
                          initial: { width: 0 },
                          animate: { width: '78%' },
                          transition: { duration: 2, delay: 1.4 },
                          className: "bg-gray-500 dark:bg-gray-600 h-2 rounded-full"
                        })
                      )
                    )
                  ),

                  // Stats Grid with mechanical icons
                  React.createElement('div', { className: "grid grid-cols-2 gap-4 mt-8" },
                    stats.slice(0, 4).map((stat, index) =>
                      React.createElement(motion.div, {
                        key: index,
                        initial: { opacity: 0, scale: 0.8 },
                        animate: { opacity: 1, scale: 1 },
                        transition: { duration: 0.5, delay: 1.6 + index * 0.1 },
                        className: "bg-gray-800 dark:bg-gray-200 rounded-xl p-4 text-center border border-gray-700 dark:border-gray-300"
                      },
                        React.createElement('div', { className: "text-gray-400 dark:text-gray-600 mb-2" }, stat.icon),
                        React.createElement('div', { className: "text-2xl font-bold text-white dark:text-gray-900 mb-1" }, stat.number),
                        React.createElement('div', { className: "text-gray-400 dark:text-gray-600 text-xs" }, stat.label)
                      )
                    )
                  )
                )
              ),

              // Simple Floating Stats with mechanical theme
              React.createElement(motion.div, {
                animate: { y: [-10, 10, -10] },
                transition: { duration: 4, repeat: Infinity },
                className: "absolute -top-4 -right-4 bg-white dark:bg-gray-800 rounded-xl shadow-lg p-4 border border-gray-200 dark:border-gray-700"
              },
                React.createElement('div', { className: "text-center" },
                  React.createElement('div', { className: "w-8 h-8 bg-gray-100 dark:bg-gray-700 rounded-lg flex items-center justify-center mx-auto mb-2" },
                    React.createElement(Target, { className: "w-5 h-5 text-gray-600 dark:text-gray-400" })
                  ),
                  React.createElement('div', { className: "text-2xl font-bold text-gray-900 dark:text-gray-100" }, "500+"),
                  React.createElement('div', { className: "text-sm text-gray-600 dark:text-gray-400" }, "Projects")
                )
              ),

              React.createElement(motion.div, {
                animate: { y: [10, -10, 10] },
                transition: { duration: 4, repeat: Infinity, delay: 2 },
                className: "absolute -bottom-4 -left-4 bg-white dark:bg-gray-800 rounded-xl shadow-lg p-4 border border-gray-200 dark:border-gray-700"
              },
                React.createElement('div', { className: "text-center" },
                  React.createElement('div', { className: "w-8 h-8 bg-gray-100 dark:bg-gray-700 rounded-lg flex items-center justify-center mx-auto mb-2" },
                    React.createElement(Award, { className: "w-5 h-5 text-gray-600 dark:text-gray-400" })
                  ),
                  React.createElement('div', { className: "text-2xl font-bold text-gray-900 dark:text-gray-100" }, "98%"),
                  React.createElement('div', { className: "text-sm text-gray-600 dark:text-gray-400" }, "Satisfaction")
                )
              )
            )
          )
        )
      )
    )
  )
}

export default Hero