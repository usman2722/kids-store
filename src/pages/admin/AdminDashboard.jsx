import React, { useEffect, useMemo, useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { ProductsAPI, uploadImage, logout, OrdersAPI } from '../../services/api'
import './admin.css'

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

const AdminDashboard = () => {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(emptyProduct)
  const [file, setFile] = useState(null)
  const [saving, setSaving] = useState(false)
  const [filter, setFilter] = useState('all')
  const [search, setSearch] = useState('')
  const [activeTab, setActiveTab] = useState('products') // products | add | orders
  const [orders, setOrders] = useState([])
  const [ordersLoading, setOrdersLoading] = useState(true)
  const [ordersError, setOrdersError] = useState('')

  const fetchData = async () => {
    setLoading(true)
    try {
      const data = await ProductsAPI.list()
      setProducts(data)
    } catch (e) {
      setError('Failed to load products')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
    ;(async () => {
      setOrdersLoading(true)
      setOrdersError('')
      try {
        const list = await OrdersAPI.list()
        setOrders(Array.isArray(list) ? list : [])
      } catch (e) {
        setOrdersError('Failed to load orders')
      } finally {
        setOrdersLoading(false)
      }
    })()
  }, [])

  const filtered = useMemo(() => {
    return products
      .filter(p => (filter === 'all' ? true : p.category === filter))
      .filter(p => (search ? (p.name?.toLowerCase() || '').includes(search.toLowerCase()) : true))
  }, [products, filter, search])

  const startCreate = () => {
    setEditing(null)
    setForm(emptyProduct)
    setFile(null)
    setActiveTab('add')
  }

  const startEdit = (p) => {
    setEditing(p)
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
    setFile(null)
  }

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
      // handle optional file upload
      let imageUrl = payload.image || ''
      if (file) {
        const { url } = await uploadImage(file)
        imageUrl = url
      }
      const body = { ...payload, image: imageUrl }
      if (editing) await ProductsAPI.update(editing.id, body)
      else await ProductsAPI.create(body)
      await fetchData()
      startCreate()
    } catch (e) {
      setError('Save failed')
    } finally {
      setSaving(false)
    }
  }

  const onDelete = async (p) => {
    if (!window.confirm('Delete this product?')) return
    try {
      await ProductsAPI.delete(p.id)
      await fetchData()
    } catch (e) {
      alert('Delete failed')
    }
  }

  const navigate = useNavigate()
  const doLogout = () => { logout(); navigate('/admin/login', { replace: true }) }

  return (
    <section className="py-5 admin-page" style={{ paddingTop: '100px' }}>
      <div className="container-fluid">
        <div className="row g-4">
          {/* Sidebar */}
          <div className="col-12 col-md-3 col-lg-2">
            <div className="card p-3 h-100 sticky-top admin-sidebar" style={{ top: 80 }}>
              <h2 className="h5 mb-3 sidebar-title">Admin</h2>
              <div className="list-group sidebar-menu">
                <button className={`list-group-item list-group-item-action ${activeTab==='products'?'active':''}`} onClick={() => setActiveTab('products')}>Products</button>
                <button className={`list-group-item list-group-item-action ${activeTab==='add'?'active':''}`} onClick={startCreate}>{editing ? 'Edit Product' : 'Add Product'}</button>
                <button className={`list-group-item list-group-item-action ${activeTab==='orders'?'active':''}`} onClick={() => setActiveTab('orders')}>Orders</button>
                <Link to="/" className="list-group-item list-group-item-action">View Website</Link>
                <button className="list-group-item list-group-item-action text-danger" onClick={doLogout}>Sign out</button>
              </div>
            </div>
          </div>
          {/* Main content column */}
          <div className="col-12 col-md-9 col-lg-10">

        <div className="row g-4 mb-5">
          <div className="col-lg-7">
            <div className="card p-3 h-100">
              <h2 className="h5 mb-3">Products</h2>
              {loading ? (
                <div>Loading...</div>
              ) : (
                <div className="table-responsive">
                  <table className="table align-middle">
                    <thead>
                      <tr>
                        <th>Image</th>
                        <th>Name</th>
                        <th>Price</th>
                        <th>Category</th>
                        <th>New</th>
                        <th></th>
                      </tr>
                    </thead>
                    <tbody>
                      {filtered.map(p => (
                        <tr key={p.id}>
                          <td style={{ width: 64 }}>
                            {p.image ? <img src={p.image} alt={p.name} style={{ width: 48, height: 48, objectFit: 'cover', borderRadius: 6 }} /> : <div className="bg-light" style={{ width: 48, height: 48, borderRadius: 6 }} />}
                          </td>
                          <td>{p.name}</td>
                          <td>${Number(p.price || 0).toFixed(2)}</td>
                          <td>{p.category}</td>
                          <td>{p.isNew ? 'Yes' : 'No'}</td>
                          <td className="text-end">
                            <button className="btn btn-sm btn-outline-secondary me-2" onClick={() => startEdit(p)}>Edit</button>
                            <button className="btn btn-sm btn-outline-danger" onClick={() => onDelete(p)}>Delete</button>
                          </td>
                        </tr>
                      ))}
                      {filtered.length === 0 && (
                        <tr>
                          <td colSpan={6} className="text-center text-muted">No products</td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>

          <div className="col-lg-5">
            <div className="card p-3 h-100">
              <h2 className="h5 mb-3">{editing ? 'Edit Product' : 'Add Product'}</h2>
              {error && <div className="alert alert-danger">{error}</div>}
              <form onSubmit={onSubmit}>
                <div className="mb-3">
                  <label className="form-label">Name</label>
                  <input className="form-control" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
                </div>
                <div className="mb-3">
                  <label className="form-label">Price</label>
                  <input type="number" step="0.01" className="form-control" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} required />
                </div>
                <div className="mb-3">
                  <label className="form-label">Brand</label>
                  <input className="form-control" value={form.brand} onChange={(e) => setForm({ ...form, brand: e.target.value })} />
                </div>
                <div className="mb-3">
                  <label className="form-label">Category</label>
                  <select className="form-select" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                    <option value="boys">Boys</option>
                    <option value="girls">Girls</option>
                    <option value="unisex">Unisex</option>
                    <option value="new">New Arrivals</option>
                  </select>
                </div>
                <div className="mb-3">
                  <label className="form-label">Sizes (comma-separated)</label>
                  <input className="form-control" value={form.sizes} onChange={(e) => setForm({ ...form, sizes: e.target.value })} />
                </div>
                <div className="mb-3">
                  <label className="form-label">Colors (comma-separated)</label>
                  <input className="form-control" value={form.colors} onChange={(e) => setForm({ ...form, colors: e.target.value })} />
                </div>
                <div className="mb-3">
                  <label className="form-label">Rating</label>
                  <input type="number" step="0.1" min="0" max="5" className="form-control" value={form.rating} onChange={(e) => setForm({ ...form, rating: e.target.value })} />
                </div>
                <div className="form-check form-switch mb-3">
                  <input className="form-check-input" type="checkbox" role="switch" id="isNew" checked={!!form.isNew} onChange={(e) => setForm({ ...form, isNew: e.target.checked })} />
                  <label className="form-check-label" htmlFor="isNew">Mark as New Arrival</label>
                </div>
                <div className="mb-3">
                  <label className="form-label">Image</label>
                  <input className="form-control" type="file" accept="image/*" onChange={(e) => setFile(e.target.files?.[0] || null)} />
                  {form.image && !file && (
                    <div className="mt-2">
                      <img src={form.image} alt="preview" style={{ width: 100, height: 100, objectFit: 'cover', borderRadius: 6 }} />
                    </div>
                  )}
                </div>
                <div className="d-flex gap-2">
                  <button className="btn btn-primary" type="submit" disabled={saving}>{saving ? 'Saving...' : (editing ? 'Update' : 'Create')}</button>
                  {editing && <button type="button" className="btn btn-outline-secondary" onClick={startCreate}>Cancel</button>}
                </div>
              </form>
            </div>
          </div>
        </div>

        {/* Orders Panel */}
        <div className="card p-3 mb-5">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h2 className="h5 m-0">Recent Orders</h2>
            <button className="btn btn-sm btn-outline-secondary" onClick={async () => {
              setOrdersLoading(true)
              setOrdersError('')
              try {
                const list = await OrdersAPI.list()
                setOrders(Array.isArray(list) ? list : [])
              } catch (e) {
                setOrdersError('Failed to load orders')
              } finally {
                setOrdersLoading(false)
              }
            }}>Refresh</button>
          </div>
          {ordersError && <div className="alert alert-danger">{ordersError}</div>}
          {ordersLoading ? (
            <div>Loading...</div>
          ) : orders.length === 0 ? (
            <div className="text-muted">No orders yet.</div>
          ) : (
            <div className="table-responsive">
              <table className="table align-middle">
                <thead>
                  <tr>
                    <th>Order ID</th>
                    <th>Customer</th>
                    <th>Date</th>
                    <th>Total</th>
                    <th>Items</th>
                    <th>Counts</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map(o => (
                    <tr key={o.id}>
                      <td style={{ maxWidth: 180 }}><code>{o.id}</code></td>
                      <td>
                        <div>{o.customer?.firstName} {o.customer?.lastName}</div>
                        <div className="text-muted" style={{ fontSize: 12 }}>{o.customer?.email}</div>
                      </td>
                      <td>{new Date(o.createdAt).toLocaleString()}</td>
                      <td>${Number(o.total || 0).toFixed(2)}</td>
                      <td>
                        <div style={{ maxWidth: 280 }}>
                          {o.items?.map((it, idx) => (
                            <div key={idx} className="d-flex align-items-center gap-2 mb-1">
                              {it.image && <img src={it.image} alt={it.name} style={{ width: 28, height: 28, objectFit: 'cover', borderRadius: 4 }} />}
                              <span>{it.name} x{it.quantity}{it.selectedSize ? ` • ${it.selectedSize}` : ''}{it.selectedColor ? ` • ${it.selectedColor}` : ''}</span>
                            </div>
                          ))}
                        </div>
                      </td>
                      <td>
                        <div>
                          <div><strong>Distinct:</strong> {o.items?.length || 0}</div>
                          <div><strong>Total qty:</strong> {(o.items || []).reduce((sum, it) => sum + Number(it.quantity || 0), 0)}</div>
                        </div>
                      </td>
                      <td><span className="badge bg-primary">{o.status || 'new'}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AdminDashboard
