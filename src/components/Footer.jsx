import React from 'react'
import { motion } from 'framer-motion'
import './Footer.css'

const Footer = () => {
  const socialLinks = [
    { icon: "📘", name: "Facebook", href: "#" },
    { icon: "📷", name: "Instagram", href: "#" },
    { icon: "🐦", name: "Twitter", href: "#" },
    { icon: "📌", name: "Pinterest", href: "#" }
  ]

  const quickLinks = [
    { name: "Privacy Policy", href: "#" },
    { name: "Terms of Service", href: "#" },
    { name: "Shipping Info", href: "#" },
    { name: "Returns", href: "#" },
    { name: "Size Guide", href: "#" },
    { name: "Contact Us", href: "#" }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  }

  return (
    <footer className="footer-section" id="contact">
      <div className="container mt-5">
        <motion.div 
          className="row g-4"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {/* Brand Section */}
          <motion.div className="col-lg-4 col-md-6" variants={itemVariants}>
            <div className="footer-brand">
              <motion.h3 
                className="footer-logo"
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                LittleThreads
              </motion.h3>
              <p className="footer-description">
                Creating magical moments through adorable children's clothing. 
                Every piece is designed with love, comfort, and endless joy in mind.
              </p>
              <div className="social-links">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={social.name}
                    href={social.href}
                    className="social-link"
                    whileHover={{ 
                      scale: 1.3,
                      rotate: 360
                    }}
                    whileTap={{ scale: 0.9 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <span className="social-icon">{social.icon}</span>
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div className="col-lg-2 col-md-6" variants={itemVariants}>
            <div className="footer-column">
              <h4 className="footer-title">Quick Links</h4>
              <ul className="footer-links">
                {quickLinks.slice(0, 3).map((link, index) => (
                  <motion.li 
                    key={link.name}
                    whileHover={{ x: 5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <a href={link.href} className="footer-link">
                      {link.name}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* More Links */}
          <motion.div className="col-lg-2 col-md-6" variants={itemVariants}>
            <div className="footer-column">
              <h4 className="footer-title">Support</h4>
              <ul className="footer-links">
                {quickLinks.slice(3).map((link, index) => (
                  <motion.li 
                    key={link.name}
                    whileHover={{ x: 5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <a href={link.href} className="footer-link">
                      {link.name}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Newsletter */}
          <motion.div className="col-lg-4 col-md-6" variants={itemVariants}>
            <div className="footer-newsletter">
              <h4 className="footer-title">Stay Updated</h4>
              <p className="newsletter-description">
                Subscribe to get special offers, free giveaways, and exclusive deals!
              </p>
              <motion.form 
                className="newsletter-form"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                viewport={{ once: true }}
              >
                <div className="input-group">
                  <input 
                    type="email" 
                    className="form-control" 
                    placeholder="Enter your email"
                    required
                  />
                  <motion.button 
                    className="btn btn-primary newsletter-btn"
                    type="submit"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <motion.span
                      animate={{ rotate: [0, 360] }}
                      transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                    >
                      ✉️
                    </motion.span>
                  </motion.button>
                </div>
              </motion.form>
            </div>
          </motion.div>
        </motion.div>

        {/* Bottom Bar */}
        <motion.div 
          className="footer-bottom"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          viewport={{ once: true }}
        >
          <div className="row align-items-center">
            <div className="col-md-6">
              <p className="copyright">
                © 2024 LittleThreads. All rights reserved. Made with 💖 for little ones.
              </p>
            </div>
            <div className="col-md-6 text-md-end">
              <div className="payment-methods">
                <motion.span 
                  className="payment-icon"
                  whileHover={{ scale: 1.2, rotate: 10 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  💳
                </motion.span>
                <motion.span 
                  className="payment-icon"
                  whileHover={{ scale: 1.2, rotate: -10 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  💰
                </motion.span>
                <motion.span 
                  className="payment-icon"
                  whileHover={{ scale: 1.2, rotate: 10 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  🏦
                </motion.span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Floating Elements */}
      <div className="footer-decorations">
        <motion.div 
          className="decoration decoration-1"
          animate={{ 
            y: [0, -20, 0],
            rotate: [0, 360]
          }}
          transition={{ 
            duration: 8, 
            repeat: Infinity, 
            ease: "easeInOut" 
          }}
        >
          🌟
        </motion.div>
        <motion.div 
          className="decoration decoration-2"
          animate={{ 
            y: [0, 15, 0],
            rotate: [0, -360]
          }}
          transition={{ 
            duration: 6, 
            repeat: Infinity, 
            ease: "easeInOut" 
          }}
        >
          🎈
        </motion.div>
        <motion.div 
          className="decoration decoration-3"
          animate={{ 
            y: [0, -10, 0],
            x: [0, 10, 0]
          }}
          transition={{ 
            duration: 10, 
            repeat: Infinity, 
            ease: "easeInOut" 
          }}
        >
          🎀
        </motion.div>
      </div>
    </footer>
  )
}

export default Footer
