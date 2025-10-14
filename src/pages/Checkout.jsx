import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { useCart } from '../context/CartContext'
import { Link } from 'react-router-dom'
import './Checkout.css'
import { OrdersAPI } from '../services/api'

const Checkout = () => {
  const { items, getTotalPrice, clearCart } = useCart()
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    paymentMethod: 'card'
  })
  const [isProcessing, setIsProcessing] = useState(false)
  const [orderComplete, setOrderComplete] = useState(false)

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsProcessing(true)
    try {
      // compute totals
      const subtotal = getTotalPrice()
      const tax = subtotal * 0.08
      const total = subtotal + tax

      // prepare order payload
      const order = {
        items: items.map(i => ({
          id: i.id,
          name: i.name,
          price: i.price,
          quantity: i.quantity,
          image: i.image,
          selectedSize: i.selectedSize || '',
          selectedColor: i.selectedColor || ''
        })),
        customer: {
          firstName: formData.firstName,
          lastName: formData.lastName,
          email: formData.email,
          phone: formData.phone,
          address: formData.address,
          city: formData.city,
          state: formData.state,
          zipCode: formData.zipCode,
        },
        paymentMethod: formData.paymentMethod,
        subtotal,
        tax,
        total
      }

      await OrdersAPI.create(order)
      setOrderComplete(true)
      clearCart()
    } catch (err) {
      alert(err.message || 'Failed to place order')
    } finally {
      setIsProcessing(false)
    }
  }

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

  if (items.length === 0 && !orderComplete) {
    return (
      <div className="checkout-page">
        <div className="container">
          <motion.div 
            className="empty-checkout text-center py-5"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="empty-checkout-icon">🛒</div>
            <h2 className="empty-checkout-title">No Items to Checkout</h2>
            <p className="empty-checkout-subtitle">
              Your cart is empty. Add some items to proceed with checkout.
            </p>
            <Link to="/cart" className="btn btn-primary btn-lg">
              View Cart
            </Link>
          </motion.div>
        </div>
      </div>
    )
  }

  if (orderComplete) {
    return (
      <div className="checkout-page">
        <div className="container">
          <motion.div 
            className="order-complete text-center py-5"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div 
              className="success-icon"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.3, type: "spring", stiffness: 300 }}
            >
              ✅
            </motion.div>
            <h2 className="success-title">Order Placed Successfully!</h2>
            <p className="success-subtitle">
              Thank you for your purchase. You will receive a confirmation email shortly.
            </p>
            <div className="success-actions">
              <Link to="/" className="btn btn-primary btn-lg">
                Continue Shopping
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    )
  }

  return (
    <div className="checkout-page">
      <div className="container">
        <motion.div 
          className="checkout-header text-center py-5"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="checkout-title">Checkout</h1>
          <p className="checkout-subtitle">
            Complete your order details below
          </p>
        </motion.div>

        <form onSubmit={handleSubmit}>
          <div className="row">
            <div className="col-lg-8">
              <motion.div 
                className="checkout-form"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
              >
                {/* Personal Information */}
                <motion.div className="form-section" variants={itemVariants}>
                  <h3 className="section-title">Personal Information</h3>
                  <div className="row">
                    <div className="col-md-6">
                      <div className="form-group">
                        <label htmlFor="firstName">First Name *</label>
                        <input
                          type="text"
                          id="firstName"
                          name="firstName"
                          value={formData.firstName}
                          onChange={handleInputChange}
                          required
                          className="form-control"
                        />
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="form-group">
                        <label htmlFor="lastName">Last Name *</label>
                        <input
                          type="text"
                          id="lastName"
                          name="lastName"
                          value={formData.lastName}
                          onChange={handleInputChange}
                          required
                          className="form-control"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="row">
                    <div className="col-md-6">
                      <div className="form-group">
                        <label htmlFor="email">Email Address *</label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          required
                          className="form-control"
                        />
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="form-group">
                        <label htmlFor="phone">Phone Number *</label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          required
                          className="form-control"
                        />
                      </div>
                    </div>
                  </div>
                </motion.div>

                {/* Shipping Address */}
                <motion.div className="form-section" variants={itemVariants}>
                  <h3 className="section-title">Shipping Address</h3>
                  <div className="form-group">
                    <label htmlFor="address">Street Address *</label>
                    <input
                      type="text"
                      id="address"
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      required
                      className="form-control"
                    />
                  </div>
                  <div className="row">
                    <div className="col-md-6">
                      <div className="form-group">
                        <label htmlFor="city">City *</label>
                        <input
                          type="text"
                          id="city"
                          name="city"
                          value={formData.city}
                          onChange={handleInputChange}
                          required
                          className="form-control"
                        />
                      </div>
                    </div>
                    <div className="col-md-3">
                      <div className="form-group">
                        <label htmlFor="state">State *</label>
                        <input
                          type="text"
                          id="state"
                          name="state"
                          value={formData.state}
                          onChange={handleInputChange}
                          required
                          className="form-control"
                        />
                      </div>
                    </div>
                    <div className="col-md-3">
                      <div className="form-group">
                        <label htmlFor="zipCode">ZIP Code *</label>
                        <input
                          type="text"
                          id="zipCode"
                          name="zipCode"
                          value={formData.zipCode}
                          onChange={handleInputChange}
                          required
                          className="form-control"
                        />
                      </div>
                    </div>
                  </div>
                </motion.div>

                {/* Payment Method */}
                <motion.div className="form-section" variants={itemVariants}>
                  <h3 className="section-title">Payment Method</h3>
                  <div className="payment-methods">
                    <label className="payment-option">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="card"
                        checked={formData.paymentMethod === 'card'}
                        onChange={handleInputChange}
                      />
                      <span className="payment-icon">💳</span>
                      <span>Credit/Debit Card</span>
                    </label>
                    <label className="payment-option">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="paypal"
                        checked={formData.paymentMethod === 'paypal'}
                        onChange={handleInputChange}
                      />
                      <span className="payment-icon">💰</span>
                      <span>PayPal</span>
                    </label>
                    <label className="payment-option">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="apple"
                        checked={formData.paymentMethod === 'apple'}
                        onChange={handleInputChange}
                      />
                      <span className="payment-icon">🍎</span>
                      <span>Apple Pay</span>
                    </label>
                  </div>
                </motion.div>
              </motion.div>
            </div>

            <div className="col-lg-4">
              <motion.div 
                className="order-summary"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <h3 className="summary-title">Order Summary</h3>
                
                <div className="order-items">
                  {items.map((item) => (
                    <div key={item.id} className="order-item">
                      <div className="item-info">
                        <img src={item.image} alt={item.name} className="item-image" />
                        <div className="item-details">
                          <h4 className="item-name">{item.name}</h4>
                          <p className="item-quantity">Qty: {item.quantity}</p>
                        </div>
                      </div>
                      <p className="item-price">${(item.price * item.quantity).toFixed(2)}</p>
                    </div>
                  ))}
                </div>

                <div className="order-totals">
                  <div className="total-row">
                    <span>Subtotal</span>
                    <span>${getTotalPrice().toFixed(2)}</span>
                  </div>
                  <div className="total-row">
                    <span>Shipping</span>
                    <span>Free</span>
                  </div>
                  <div className="total-row">
                    <span>Tax</span>
                    <span>${(getTotalPrice() * 0.08).toFixed(2)}</span>
                  </div>
                  <div className="total-row final-total">
                    <span>Total</span>
                    <span>${(getTotalPrice() * 1.08).toFixed(2)}</span>
                  </div>
                </div>

                <motion.button 
                  type="submit"
                  className="btn btn-primary btn-lg place-order-btn w-100"
                  disabled={isProcessing}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {isProcessing ? (
                    <>
                      <span className="spinner"></span>
                      Processing...
                    </>
                  ) : (
                    'Place Order'
                  )}
                </motion.button>
              </motion.div>
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}

export default Checkout
