import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { ProductsAPI, uploadImage } from '../../services/api'

const emptyProduct = {
  name: '',
  price: '',
  image: '',
  category: 'boys',
  isNew: false,
  sizes: '',
  colors: '',
  rating: '',
  brand: ''
}

const AdminProductForm = () => {
  const { id } = useParams()
  const isEdit = Boolean(id)
  const [form, setForm] = useState(emptyProduct)
  const [file, setFile] = useState(null)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(isEdit)
  const navigate = useNavigate()

  useEffect(() => {
    let mounted = true
    if (!isEdit) return
    ;(async () => {
      try {
        const p = await ProductsAPI.get(id)
        if (!mounted) return
        setForm({
          name: p.name || '',
          price: p.price || '',
          image: p.image || '',
          category: p.category || 'boys',
          isNew: !!p.isNew,
          sizes: Array.isArray(p.sizes) ? p.sizes.join(', ') : (p.sizes || ''),
          colors: Array.isArray(p.colors) ? p.colors.join(', ') : (p.colors || ''),
          rating: p.rating || '',
          brand: p.brand || ''
        })
      } catch (e) {
        setError('Failed to load product')
      } finally {
        setLoading(false)
      }
    })()
    return () => { mounted = false }
  }, [id, isEdit])

  const onSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    setError('')
    const payload = {
      ...form,
      sizes: (form.sizes || '').split(',').map(s => s.trim()).filter(Boolean),
      colors: (form.colors || '').split(',').map(s => s.trim()).filter(Boolean),
      isNew: !!form.isNew,
    }
    try {
      let imageUrl = payload.image || ''
      if (file) {
        const { url } = await uploadImage(file)
        imageUrl = url
      }
      const body = { ...payload, image: imageUrl }
      if (isEdit) await ProductsAPI.update(id, body)
      else await ProductsAPI.create(body)
      navigate('/admin/products', { replace: true })
    } catch (e) {
      setError('Save failed')
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <div className="card p-3">Loading...</div>

  return (
    <div className="card p-3">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h1 className="h5 m-0">{isEdit ? 'Edit Product' : 'Add Product'}</h1>
        <button className="btn btn-outline-secondary" onClick={() => navigate('/admin/products')}>Back</button>
      </div>
      {error && <div className="alert alert-danger">{error}</div>}
      <form onSubmit={onSubmit}>
        <div className="row g-3">
          <div className="col-md-6">
            <label className="form-label">Name</label>
            <input className="form-control" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
          </div>
          <div className="col-md-3">
            <label className="form-label">Price</label>
            <input type="number" step="0.01" className="form-control" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} required />
          </div>
          <div className="col-md-3">
            <label className="form-label">Rating</label>
            <input type="number" step="0.1" min="0" max="5" className="form-control" value={form.rating} onChange={(e) => setForm({ ...form, rating: e.target.value })} />
          </div>
          <div className="col-md-4">
            <label className="form-label">Brand</label>
            <input className="form-control" value={form.brand} onChange={(e) => setForm({ ...form, brand: e.target.value })} />
          </div>
          <div className="col-md-4">
            <label className="form-label">Category</label>
            <select className="form-select" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
              <option value="boys">Boys</option>
              <option value="girls">Girls</option>
              <option value="unisex">Unisex</option>
              <option value="new">New Arrivals</option>
            </select>
          </div>
          <div className="col-md-4">
            <div className="form-check form-switch mt-4">
              <input className="form-check-input" type="checkbox" role="switch" id="isNew" checked={!!form.isNew} onChange={(e) => setForm({ ...form, isNew: e.target.checked })} />
              <label className="form-check-label ms-2" htmlFor="isNew">New Arrival</label>
            </div>
          </div>
          <div className="col-md-6">
            <label className="form-label">Sizes (comma-separated)</label>
            <input className="form-control" value={form.sizes} onChange={(e) => setForm({ ...form, sizes: e.target.value })} />
          </div>
          <div className="col-md-6">
            <label className="form-label">Colors (comma-separated)</label>
            <input className="form-control" value={form.colors} onChange={(e) => setForm({ ...form, colors: e.target.value })} />
          </div>
          <div className="col-md-6">
            <label className="form-label">Image</label>
            <input className="form-control" type="file" accept="image/*" onChange={(e) => setFile(e.target.files?.[0] || null)} />
            {form.image && !file && (
              <div className="mt-2">
                <img src={form.image} alt="preview" style={{ width: 120, height: 120, objectFit: 'cover', borderRadius: 6 }} />
              </div>
            )}
          </div>
        </div>
        <div className="mt-3 d-flex gap-2">
          <button className="btn btn-primary" type="submit" disabled={saving}>{saving ? 'Saving...' : (isEdit ? 'Update' : 'Create')}</button>
          <button type="button" className="btn btn-outline-secondary" onClick={() => navigate('/admin/products')}>Cancel</button>
        </div>
      </form>
    </div>
  )
}

export default AdminProductForm
