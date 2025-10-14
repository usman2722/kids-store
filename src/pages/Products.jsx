import React, { useMemo, useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import ProductCard from '../components/ProductCard'
import { ProductsAPI } from '../services/api'
import { categories as categoryList } from '../assets/products'

const sorters = {
  relevance: () => 0,
  priceAsc: (a, b) => a.price - b.price,
  priceDesc: (a, b) => b.price - a.price,
  ratingDesc: (a, b) => b.rating - a.rating,
  newest: (a, b) => (b.isNew === a.isNew ? 0 : b.isNew ? 1 : -1)
}

const Products = ({ initialCategory = 'all', title = 'All Products' }) => {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState(initialCategory)
  const [priceMin, setPriceMin] = useState('')
  const [priceMax, setPriceMax] = useState('')
  const [isNewOnly, setIsNewOnly] = useState(false)
  const [size, setSize] = useState('')
  const [color, setColor] = useState('')
  const [brand, setBrand] = useState('')
  const [ratingMin, setRatingMin] = useState('')
  const [sort, setSort] = useState('relevance')
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    setCategory(initialCategory)
  }, [initialCategory])

  useEffect(() => {
    let mounted = true
    ;(async () => {
      setLoading(true)
      setError('')
      try {
        const data = await ProductsAPI.list()
        if (mounted) setProducts(Array.isArray(data) ? data : [])
      } catch (e) {
        if (mounted) setError('Failed to load products')
      } finally {
        if (mounted) setLoading(false)
      }
    })()
    return () => { mounted = false }
  }, [])

  // Derive facets
  const facets = useMemo(() => {
    const sizes = new Set()
    const colors = new Set()
    const brands = new Set()
    products.forEach(p => {
      p.sizes?.forEach(s => sizes.add(s))
      p.colors?.forEach(c => colors.add(c))
      if (p.brand) brands.add(p.brand)
    })
    return { sizes: [...sizes], colors: [...colors], brands: [...brands] }
  }, [products])

  const filtered = useMemo(() => {
    return products
      .filter(p => (category === 'all' || category === 'new' ? true : p.category === category))
      .filter(p => (category === 'new' ? p.isNew : true))
      .filter(p => {
        const q = search.trim().toLowerCase()
        if (!q) return true
        return (
          p.name.toLowerCase().includes(q) ||
          p.brand?.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
        )
      })
      .filter(p => (isNewOnly ? p.isNew : true))
      .filter(p => (priceMin !== '' ? p.price >= Number(priceMin) : true))
      .filter(p => (priceMax !== '' ? p.price <= Number(priceMax) : true))
      .filter(p => (size ? (p.sizes || []).includes(size) : true))
      .filter(p => (color ? (p.colors || []).includes(color) : true))
      .filter(p => (brand ? p.brand === brand : true))
      .filter(p => (ratingMin !== '' ? p.rating >= Number(ratingMin) : true))
      .sort(sorters[sort])
  }, [products, category, search, isNewOnly, priceMin, priceMax, size, color, brand, ratingMin, sort])

  const resetFilters = () => {
    setSearch('')
    setCategory(initialCategory)
    setPriceMin('')
    setPriceMax('')
    setIsNewOnly(false)
    setSize('')
    setColor('')
    setBrand('')
    setRatingMin('')
    setSort('relevance')
  }

  return (
    <section className="py-5">
      <div className="container">
        <motion.div 
          className="mb-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h2 className="section-title">{title}</h2>
          <p className="section-subtitle">Find the perfect items using filters</p>
        </motion.div>

        <div className="row g-4">
          {/* Filters */}
          <div className="col-lg-3">
            <div className="card p-3 shadow-sm">
              {error && <div className="alert alert-danger">{error}</div>}
              <div className="mb-3">
                <label className="form-label">Search</label>
                <input className="form-control" value={search} onChange={e => setSearch(e.target.value)} placeholder="Search products..." />
              </div>

              <div className="mb-3">
                <label className="form-label">Category</label>
                <select className="form-select" value={category} onChange={e => setCategory(e.target.value)}>
                  {categoryList.map(c => (
                    <option key={c.key} value={c.key}>{c.label}</option>
                  ))}
                </select>
              </div>

              <div className="mb-3">
                <label className="form-label">Price Range ($)</label>
                <div className="d-flex gap-2">
                  <input type="number" min="0" className="form-control" placeholder="Min" value={priceMin} onChange={e => setPriceMin(e.target.value)} />
                  <input type="number" min="0" className="form-control" placeholder="Max" value={priceMax} onChange={e => setPriceMax(e.target.value)} />
                </div>
              </div>

              <div className="mb-3 form-check">
                <input id="newOnly" className="form-check-input" type="checkbox" checked={isNewOnly} onChange={e => setIsNewOnly(e.target.checked)} />
                <label className="form-check-label" htmlFor="newOnly">New arrivals only</label>
              </div>

              <div className="mb-3">
                <label className="form-label">Size</label>
                <select className="form-select" value={size} onChange={e => setSize(e.target.value)}>
                  <option value="">Any</option>
                  {facets.sizes.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>

              <div className="mb-3">
                <label className="form-label">Color</label>
                <select className="form-select" value={color} onChange={e => setColor(e.target.value)}>
                  <option value="">Any</option>
                  {facets.colors.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>

              <div className="mb-3">
                <label className="form-label">Brand</label>
                <select className="form-select" value={brand} onChange={e => setBrand(e.target.value)}>
                  <option value="">Any</option>
                  {facets.brands.map(b => <option key={b} value={b}>{b}</option>)}
                </select>
              </div>

              <div className="mb-3">
                <label className="form-label">Min Rating</label>
                <select className="form-select" value={ratingMin} onChange={e => setRatingMin(e.target.value)}>
                  <option value="">Any</option>
                  <option value="3">3+</option>
                  <option value="4">4+</option>
                  <option value="4.5">4.5+</option>
                </select>
              </div>

              <div className="mb-3">
                <label className="form-label">Sort by</label>
                <select className="form-select" value={sort} onChange={e => setSort(e.target.value)}>
                  <option value="relevance">Relevance</option>
                  <option value="priceAsc">Price: Low to High</option>
                  <option value="priceDesc">Price: High to Low</option>
                  <option value="ratingDesc">Rating: High to Low</option>
                  <option value="newest">Newest</option>
                </select>
              </div>

              <button className="btn btn-outline-secondary w-100" onClick={resetFilters}>Reset Filters</button>
            </div>
          </div>

          {/* Results */}
          <div className="col-lg-9">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <span className="text-muted">{filtered.length} results</span>
            </div>
            <div className="row g-4">
              {loading ? (
                <div className="text-center text-muted py-5">Loading...</div>
              ) : filtered.map(p => (
                <div key={p.id} className="col-lg-4 col-md-6">
                  <ProductCard product={p} />
                </div>
              ))}
              {filtered.length === 0 && (
                <div className="text-center text-muted py-5">No products match your filters.</div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Products
