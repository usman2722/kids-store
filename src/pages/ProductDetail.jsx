import React, { useEffect, useMemo, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import ProductCard from '../components/ProductCard'
import { useCart } from '../context/CartContext'
import { ProductsAPI } from '../services/api'

const ProductDetail = () => {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let mounted = true
    ;(async () => {
      setLoading(true)
      setError('')
      try {
        const data = await ProductsAPI.get(id)
        if (mounted) setProduct(data)
      } catch (e) {
        if (mounted) setError('Product not found')
      } finally {
        if (mounted) setLoading(false)
      }
    })()
    return () => { mounted = false }
  }, [id])
  const { addToCart } = useCart()
  const [selectedSize, setSelectedSize] = useState('')
  const [selectedColor, setSelectedColor] = useState('')
  const [showLightbox, setShowLightbox] = useState(false)
  const [related, setRelated] = useState([])

  useEffect(() => {
    let mounted = true
    ;(async () => {
      if (!product) return
      try {
        const all = await ProductsAPI.list()
        const rel = all.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4)
        if (mounted) setRelated(rel)
      } catch {}
    })()
    return () => { mounted = false }
  }, [product])

  if (loading) {
    return (
      <section className="py-5" style={{ paddingTop: '100px' }}>
        <div className="container text-center">
          <div>Loading...</div>
        </div>
      </section>
    )
  }

  if (!product) {
    return (
      <section className="py-5">
        <div className="container text-center">
          <h3 className="mb-3">{error || 'Product not found'}</h3>
          <Link className="btn btn-primary" to="/products">Back to products</Link>
        </div>
      </section>
    )
  }


  const handleAdd = () => {
    const lineItem = {
      ...product,
      // Attach chosen options (if any)
      selectedSize: selectedSize || (product.sizes?.[0] || ''),
      selectedColor: selectedColor || (product.colors?.[0] || '')
    }
    addToCart(lineItem)
  }

  return (
    <section className="py-5" style={{ paddingTop: '100px' }}>
      <div className="container">
        {/* Breadcrumb and Title */}
        <div className="mb-4">
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb">
              <li className="breadcrumb-item"><Link to="/">Home</Link></li>
              <li className="breadcrumb-item"><Link to={product ? `/category/${product.category}` : '/products'}>{product?.category || 'Products'}</Link></li>
              <li className="breadcrumb-item active" aria-current="page">{product.name}</li>
            </ol>
          </nav>
          <h1 className="h3 mb-0">{product.name}</h1>
        </div>

        <div className="row g-4">
          {/* Image */}
          <div className="col-lg-6">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="p-3 bg-white rounded shadow-sm">
              <button
                type="button"
                className="p-0 border-0 bg-transparent"
                style={{ cursor: 'zoom-in' }}
                onClick={() => setShowLightbox(true)}
                aria-label="View larger image"
              >
                <img src={product.image} alt={product.name} className="img-fluid" />
              </button>
            </motion.div>
          </div>

          {/* Info */}
          <div className="col-lg-6">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
              <h2 className="mb-2 d-none">{product.name}</h2>
              <div className="mb-2 text-warning">
                {'★'.repeat(Math.round(product.rating || 4))}
                <span className="ms-2 text-muted">{product.rating?.toFixed(1) || '4.0'}</span>
              </div>
              <div className="h4 mb-3">${product.price.toFixed(2)}</div>
              <div className="text-muted mb-4">Brand: {product.brand || '—'} • Category: {product.category}</div>

              {product.sizes?.length ? (
                <div className="mb-3">
                  <label className="form-label">Size</label>
                  <div className="d-flex flex-wrap gap-2">
                    {product.sizes.map(s => (
                      <button key={s} className={`btn btn-sm ${selectedSize === s ? 'btn-primary' : 'btn-outline-primary'}`} onClick={() => setSelectedSize(s)}>
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              ) : null}

              {product.colors?.length ? (
                <div className="mb-3">
                  <label className="form-label">Color</label>
                  <div className="d-flex flex-wrap gap-2">
                    {product.colors.map(c => (
                      <button key={c} className={`btn btn-sm ${selectedColor === c ? 'btn-secondary' : 'btn-outline-secondary'}`} onClick={() => setSelectedColor(c)}>
                        {c}
                      </button>
                    ))}
                  </div>
                </div>
              ) : null}

              <div className="d-flex gap-3 mt-4">
                <button className="btn btn-primary btn-lg" onClick={handleAdd}>Add to Cart</button>
                <Link className="btn btn-outline-secondary btn-lg" to="/products">Continue Shopping</Link>
              </div>
            </motion.div>
          </div>
        </div>

        {related.length > 0 && (
          <div className="mt-5">
            <h4 className="mb-3">You might also like</h4>
            <div className="row g-4">
              {related.map(r => (
                <div key={r.id} className="col-md-6 col-lg-3">
                  <ProductCard product={r} />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Lightbox */}
      {showLightbox && (
        <motion.div
          className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center"
          style={{ backgroundColor: 'rgba(0,0,0,0.8)', zIndex: 1050 }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={() => setShowLightbox(false)}
        >
          <motion.img
            src={product.image}
            alt={product.name}
            className="img-fluid"
            style={{ maxHeight: '85vh', cursor: 'zoom-out' }}
            initial={{ scale: 0.95 }}
            animate={{ scale: 1 }}
            onClick={(e) => e.stopPropagation()}
          />
          <button
            type="button"
            className="btn btn-light position-absolute"
            style={{ top: 20, right: 20 }}
            onClick={() => setShowLightbox(false)}
          >
            Close
          </button>
        </motion.div>
      )}

    </section>
  )
}

export default ProductDetail
