import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import ProductCard from './ProductCard'
import './FeaturedProducts.css'
import { ProductsAPI } from '../services/api'

const FeaturedProducts = () => {
  const [activeFilter, setActiveFilter] = useState('all')
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let mounted = true
    ;(async () => {
      setLoading(true)
      setError('')
      try {
        const data = await ProductsAPI.list()
        if (mounted) setProducts(Array.isArray(data) ? data.slice(-6).reverse() : [])
      } catch (e) {
        if (mounted) setError('Failed to load featured products')
      } finally {
        if (mounted) setLoading(false)
      }
    })()
    return () => { mounted = false }
  }, [])

  const filters = [
    { key: 'all', label: 'All Products' },
    { key: 'boys', label: 'Boys' },
    { key: 'girls', label: 'Girls' },
    { key: 'new', label: 'New Arrivals' }
  ]

  // Simple inline SVG icons for categories
  const categoryIcons = {
    all: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" style={{ marginRight: 8 }}>
        <path d="M3 3h8v8H3V3zm10 0h8v8h-8V3zM3 13h8v8H3v-8zm10 0h8v8h-8v-8z" />
      </svg>
    ),
    boys: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" style={{ marginRight: 8 }}>
        <path d="M12 2l4 4-2 2-1-1-3 3 3 3-1 1 2 2-4 4-2-2 1-1-3-3-3 3-1-1-2 2 4 4 6-6 6 6 4-4-6-6 3-3 1 1 2-2-4-4-2 2 1 1-3 3-3-3 1-1-2-2z"/>
      </svg>
    ),
    girls: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" style={{ marginRight: 8 }}>
        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 6 4 4 6.5 4 8.04 4 9.54 4.81 10.35 6.09 11.16 4.81 12.66 4 14.2 4 16.7 4 18.7 6 18.7 8.5c0 3.78-3.4 6.86-8.05 11.54L12 21.35z"/>
      </svg>
    ),
    new: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" style={{ marginRight: 8 }}>
        <path d="M11 2l1.5 4.5L17 8l-4.5 1.5L11 14l-1.5-4.5L5 8l4.5-1.5L11 2zm8 8l1 3 3 1-3 1-1 3-1-3-3-1 3-1 1-3zM2 13l1 3 3 1-3 1-1 3-1-3-3-1 3-1 1-3z"/>
      </svg>
    )
  }

  const filteredProducts = products.filter(product => {
    if (activeFilter === 'all') return true
    if (activeFilter === 'new') return product.isNew
    return product.category === activeFilter
  })

  const activeLabel = filters.find(f => f.key === activeFilter)?.label || 'All Products'
  const exploreHref = activeFilter === 'all' ? '/products' : `/category/${activeFilter}`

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
    hidden: { opacity: 0, y: 50 },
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
    <section className="featured-products py-5" id="shop">
      <div className="container">
        <motion.div 
          className="text-center mb-5"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title">Featured Products</h2>
          <p className="section-subtitle">
            Discover our most loved collections for your little ones
          </p>
        </motion.div>

        {/* Filter Buttons */}
        <motion.div 
          className="filter-buttons text-center mb-5"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          {filters.map((filter) => (
            <motion.button
              key={filter.key}
              className={`filter-btn ${activeFilter === filter.key ? 'active' : ''}`}
              onClick={() => setActiveFilter(filter.key)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center' }}>
                {categoryIcons[filter.key] || null}
                {filter.label}
              </span>
            </motion.button>
          ))}
          <div className="mt-3">
            <Link 
              to={exploreHref}
              className="btn btn-sm btn-outline-primary"
              style={{ textDecoration: 'none' }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center' }}>
                {(categoryIcons[activeFilter] || categoryIcons.all)}
                Explore more in {activeLabel}
              </span>
            </Link>
          </div>
        </motion.div>

        {/* Products Grid */}
        <motion.div 
          key={activeFilter}
          className="row g-4"
          variants={containerVariants}
          initial="visible"
          animate="visible"
        >
          {loading ? (
            <div className="text-center text-muted py-5">Loading...</div>
          ) : filteredProducts.map((product) => (
            <motion.div 
              key={product.id}
              className="col-lg-4 col-md-6"
              variants={itemVariants}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
          {filteredProducts.length === 0 && (
            <div className="text-center text-muted py-5">No products to display.</div>
          )}
        </motion.div>

        {/* View All Button */}
        <motion.div 
          className="text-center mt-5"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <Link 
            to="/products"
            className="btn btn-outline-primary btn-lg view-all-btn"
            style={{ textDecoration: 'none' }}
          >
            <motion.span
              whileHover={{ 
                scale: 1.05,
                backgroundColor: "#ff6b9d",
                borderColor: "#ff6b9d",
                color: "white"
              }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
            View All Products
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
            </motion.span>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}

export default FeaturedProducts
