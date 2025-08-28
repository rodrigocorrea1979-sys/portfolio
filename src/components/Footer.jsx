import React from 'react'
import { motion } from 'framer-motion'
import { FiGithub, FiLinkedin, FiTwitter, FiMail } from 'react-icons/fi'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const socialLinks = [
    { icon: FiGithub, url: 'https://github.com/yourusername', label: 'GitHub' },
    { icon: FiLinkedin, url: 'https://linkedin.com/in/yourusername', label: 'LinkedIn' },
    { icon: FiTwitter, url: 'https://twitter.com/yourusername', label: 'Twitter' },
    { icon: FiMail, url: 'mailto:your.email@example.com', label: 'Email' }
  ]

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' }
  ]

  const scrollToSection = (href) => {
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const handleKeyDown = (e, href) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      scrollToSection(href)
    }
  }

  return (
    <footer className="bg-gray-900/50 backdrop-blur-sm border-t border-gray-800" role="contentinfo">
      <div className="container py-12">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Brand Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold gradient-text mb-4">Portfolio</h3>
            <p className="text-gray-400 mb-6">
              Full Stack Developer passionate about creating beautiful, functional, 
              and user-centered digital experiences.
            </p>
            <div className="flex space-x-4" role="list" aria-label="Social media links">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-gray-800/50 rounded-lg flex items-center justify-center text-gray-400 hover:text-white hover:bg-purple-600/20 transition-all duration-200"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  aria-label={`Visit my ${social.label} profile (opens in new tab)`}
                  role="listitem"
                >
                  <social.icon size={18} aria-hidden="true" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2" role="list" aria-label="Navigation links">
              {quickLinks.map((link, index) => (
                <li key={index} role="listitem">
                  <motion.a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault()
                      scrollToSection(link.href)
                    }}
                    onKeyDown={(e) => handleKeyDown(e, link.href)}
                    className="text-gray-400 hover:text-white transition-colors duration-200"
                    whileHover={{ x: 5 }}
                    tabIndex="0"
                    aria-label={`Navigate to ${link.name} section`}
                  >
                    {link.name}
                  </motion.a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
            <address className="space-y-3 text-gray-400 not-italic">
              <p>📍 San Francisco, CA</p>
              <p>
                📧 <a href="mailto:your.email@example.com" className="hover:text-white transition-colors duration-200" aria-label="Send me an email">
                  your.email@example.com
                </a>
              </p>
              <p>
                📱 <a href="tel:+15551234567" className="hover:text-white transition-colors duration-200" aria-label="Call me">
                  +1 (555) 123-4567
                </a>
              </p>
            </address>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center"
        >
          <p className="text-gray-400 text-sm">
            © {currentYear} Rodrigo Correa. All rights reserved.
          </p>
          <nav className="flex space-x-6 mt-4 md:mt-0" role="navigation" aria-label="Legal links">
            <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors duration-200" aria-label="Read privacy policy">
              Privacy Policy
            </a>
            <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors duration-200" aria-label="Read terms of service">
              Terms of Service
            </a>
          </nav>
        </motion.div>
      </div>
    </footer>
  )
}

export default Footer
