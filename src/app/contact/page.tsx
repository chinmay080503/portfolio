'use client'

import { useState } from 'react'
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaLinkedin, FaGithub, FaCalendarAlt } from 'react-icons/fa'
import { motion } from 'framer-motion'
import { fadeInUp, fadeIn, slideInLeft, slideInRight } from '@/utils/animations'

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type FormStatus = 'idle' | 'loading' | 'success' | 'error';

export default function Contact() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    subject: '',
    message: ''
  })
  const [status, setStatus] = useState<FormStatus>('idle')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('loading')

    try {
      // You can integrate with EmailJS, Formspree, or your own backend here
      // For now, we'll simulate a successful submission
      await new Promise(resolve => setTimeout(resolve, 1500)) // Simulate API call
      
      setStatus('success')
      setFormData({ name: '', email: '', subject: '', message: '' })
      
      // Reset success message after 5 seconds
      setTimeout(() => setStatus('idle'), 5000)
    } catch {
      setStatus('error')
      setTimeout(() => setStatus('idle'), 5000)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  const socialLinks = [
    {
      name: 'LinkedIn',
      icon: FaLinkedin,
      url: 'https://www.linkedin.com/in/chinmay-srivastava-3436421b4/',
      color: 'text-blue-600 dark:text-blue-400'
    },
    {
      name: 'GitHub',
      icon: FaGithub,
      url: 'https://github.com/chinmay080503',
      color: 'text-gray-800 dark:text-gray-300'
    },
    {
      name: 'Email',
      icon: FaEnvelope,
      url: 'mailto:srivastava.chinmay03@gmail.com',
      color: 'text-red-600 dark:text-red-400'
    }
  ]

  return (
    <div className="container max-w-7xl mx-auto py-12 px-4">
      <motion.h1 
        className="text-4xl font-bold mb-4 text-center"
        {...fadeInUp}
      >
        Let's Connect
      </motion.h1>
      
      <motion.p
        className="text-lg text-gray-600 dark:text-gray-400 mb-12 text-center max-w-2xl mx-auto"
        {...fadeInUp}
        transition={{ delay: 0.1 }}
      >
        I'm always excited to discuss data analytics opportunities, collaborate on projects, or share insights about the data world.
      </motion.p>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Contact Information */}
        <motion.div 
          className="space-y-8"
          {...slideInLeft}
        >
          <motion.div {...fadeInUp}>
            <h2 className="text-2xl font-semibold mb-4 text-gray-800 dark:text-white">Get in Touch</h2>
            <p className="text-gray-600 dark:text-gray-300">
              Whether you have a data project in mind, want to discuss analytics opportunities, 
              or just want to chat about data trends, feel free to reach out!
            </p>
          </motion.div>
          
          <motion.div 
            className="space-y-6"
            variants={fadeIn}
            initial="initial"
            animate="animate"
          >
            <motion.div 
              className="flex items-start gap-4 p-4 bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700"
              variants={fadeInUp}
              whileHover={{ x: 8, boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)' }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                <FaEnvelope className="h-6 w-6 text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-800 dark:text-white">Email</h3>
                <a 
                  href="mailto:srivastava.chinmay03@gmail.com" 
                  className="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  srivastava.chinmay03@gmail.com
                </a>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">I typically respond within 24 hours</p>
              </div>
            </motion.div>
            
            <motion.div 
              className="flex items-start gap-4 p-4 bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700"
              variants={fadeInUp}
              whileHover={{ x: 8, boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)' }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="p-3 bg-green-100 dark:bg-green-900/30 rounded-lg">
                <FaPhone className="h-6 w-6 text-green-600 dark:text-green-400" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-800 dark:text-white">Phone / WhatsApp</h3>
                <a 
                  href="tel:+916306933858" 
                  className="text-gray-600 dark:text-gray-300 hover:text-green-600 dark:hover:text-green-400 transition-colors"
                >
                  +91 6306933858
                </a>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Available for calls 10 AM - 6 PM IST</p>
              </div>
            </motion.div>
            
            <motion.div 
              className="flex items-start gap-4 p-4 bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700"
              variants={fadeInUp}
              whileHover={{ x: 8, boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)' }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="p-3 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
                <FaMapMarkerAlt className="h-6 w-6 text-purple-600 dark:text-purple-400" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-800 dark:text-white">Location</h3>
                <p className="text-gray-600 dark:text-gray-300">Prayagraj, Uttar Pradesh</p>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Open to remote opportunities & relocation</p>
              </div>
            </motion.div>

            <motion.div 
              className="flex items-start gap-4 p-4 bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700"
              variants={fadeInUp}
              whileHover={{ x: 8, boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)' }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="p-3 bg-yellow-100 dark:bg-yellow-900/30 rounded-lg">
                <FaCalendarAlt className="h-6 w-6 text-yellow-600 dark:text-yellow-400" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-800 dark:text-white">Availability</h3>
                <p className="text-gray-600 dark:text-gray-300">Open for Internships & Entry-Level Positions</p>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Starting from June 2024</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Social Links */}
          <motion.div 
            className="pt-8"
            variants={fadeInUp}
          >
            <h3 className="text-xl font-semibold mb-4 text-gray-800 dark:text-white">Connect on Social</h3>
            <div className="flex gap-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`p-3 rounded-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-all ${social.color}`}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  whileTap={{ scale: 0.95 }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + index * 0.1 }}
                >
                  <social.icon className="h-6 w-6" />
                </motion.a>
              ))}
            </div>
          </motion.div>
        </motion.div>
        
        {/* Contact Form */}
        <motion.div 
          className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700"
          {...slideInRight}
        >
          <motion.form 
            onSubmit={handleSubmit} 
            className="space-y-6"
            variants={fadeIn}
            initial="initial"
            animate="animate"
          >
            <motion.h3 
              className="text-2xl font-bold text-gray-800 dark:text-white mb-6"
              variants={fadeInUp}
            >
              Send a Message
            </motion.h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <motion.div variants={fadeInUp}>
                <label htmlFor="name" className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
                  Your Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-800 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                  placeholder="John Doe"
                />
              </motion.div>
              
              <motion.div variants={fadeInUp}>
                <label htmlFor="email" className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
                  Your Email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-800 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                  placeholder="john@example.com"
                />
              </motion.div>
            </div>
            
            <motion.div variants={fadeInUp}>
              <label htmlFor="subject" className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
                Subject *
              </label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-800 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                placeholder="e.g., Data Analysis Opportunity"
              />
            </motion.div>
            
            <motion.div variants={fadeInUp}>
              <label htmlFor="message" className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
                Your Message *
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={5}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-800 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all resize-none"
                placeholder="Tell me about your data project or opportunity..."
              />
            </motion.div>
            
            <motion.button
              type="submit"
              disabled={status === 'loading'}
              className="w-full py-3 px-6 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {status === 'loading' ? (
                <span className="flex items-center justify-center">
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Sending Message...
                </span>
              ) : (
                'Send Message'
              )}
            </motion.button>
            
            {status === 'success' && (
              <motion.div 
                className="p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <p className="text-green-700 dark:text-green-400 text-center font-medium">
                  ✓ Message sent successfully! I'll get back to you soon.
                </p>
              </motion.div>
            )}
            
            {status === 'error' && (
              <motion.div 
                className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <p className="text-red-700 dark:text-red-400 text-center font-medium">
                  ✗ Failed to send message. Please try again or email me directly.
                </p>
              </motion.div>
            )}
          </motion.form>
        </motion.div>
      </div>
    </div>
  )
}