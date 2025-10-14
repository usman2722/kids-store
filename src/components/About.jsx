import React from 'react'
import { motion } from 'framer-motion'
import './About.css'

const About = () => {
  const features = [
    {
      icon: "👶",
      title: "Baby-Friendly",
      description: "Soft, comfortable fabrics designed for sensitive skin"
    },
    {
      icon: "🌈",
      title: "Colorful Designs",
      description: "Bright, playful patterns that spark imagination"
    },
    {
      icon: "🔒",
      title: "Safe & Durable",
      description: "High-quality materials that withstand active play"
    },
    {
      icon: "💝",
      title: "Made with Love",
      description: "Every piece crafted with care for your little ones"
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  }

  return (
    <section className="about-section py-5" id="about">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <motion.div 
                className="about-illustration"
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className="illustration-container">
                  <motion.div 
                    className="floating-element element-1"
                    animate={{ 
                      y: [0, -20, 0],
                      rotate: [0, 5, 0, -5, 0]
                    }}
                    transition={{ 
                      duration: 4, 
                      repeat: Infinity, 
                      ease: "easeInOut" 
                    }}
                  >
                    🧸
                  </motion.div>
                  <motion.div 
                    className="floating-element element-2"
                    animate={{ 
                      y: [0, 15, 0],
                      rotate: [0, -3, 0, 3, 0]
                    }}
                    transition={{ 
                      duration: 3, 
                      repeat: Infinity, 
                      ease: "easeInOut" 
                    }}
                  >
                    👗
                  </motion.div>
                  <motion.div 
                    className="floating-element element-3"
                    animate={{ 
                      y: [0, -10, 0],
                      x: [0, 10, 0]
                    }}
                    transition={{ 
                      duration: 5, 
                      repeat: Infinity, 
                      ease: "easeInOut" 
                    }}
                  >
                    🎈
                  </motion.div>
                  <motion.div 
                    className="floating-element element-4"
                    animate={{ 
                      y: [0, 12, 0],
                      rotate: [0, 4, 0, -4, 0]
                    }}
                    transition={{ 
                      duration: 6, 
                      repeat: Infinity, 
                      ease: "easeInOut" 
                    }}
                  >
                    ⭐
                  </motion.div>
                  <div className="main-illustration">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    >
                      🎠
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>

          <div className="col-lg-6">
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <h2 className="about-title">About LittleThreads</h2>
              <p className="about-description">
                At LittleThreads, we believe that every child deserves to look and feel amazing. 
                Our carefully curated collection combines comfort, style, and durability to create 
                clothing that parents love and children adore wearing.
              </p>
              <p className="about-description">
                From cozy onesies for bedtime stories to playful dresses for playground adventures, 
                we've got your little one covered for every moment of their magical journey.
              </p>

              <motion.div 
                className="features-grid"
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                {features.map((feature, index) => (
                  <motion.div 
                    key={index}
                    className="feature-item"
                    variants={itemVariants}
                    whileHover={{ scale: 1.05 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <div className="feature-icon">{feature.icon}</div>
                    <div className="feature-content">
                      <h4 className="feature-title">{feature.title}</h4>
                      <p className="feature-description">{feature.description}</p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>

              <motion.button 
                className="btn btn-primary btn-lg learn-more-btn"
                whileHover={{ 
                  scale: 1.05,
                  boxShadow: "0 10px 30px rgba(255, 107, 157, 0.4)"
                }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                Learn More About Us
                <motion.svg 
                  width="20" 
                  height="20" 
                  viewBox="0 0 24 24" 
                  fill="none"
                  className="ms-2"
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  <path 
                    d="M5 12H19M19 12L12 5M19 12L12 19" 
                    stroke="currentColor" 
                    strokeWidth="2" 
                    strokeLinecap="round" 
                    strokeLinejoin="round"
                  />
                </motion.svg>
              </motion.button>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
