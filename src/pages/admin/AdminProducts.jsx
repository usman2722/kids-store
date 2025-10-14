import React, { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ProductsAPI } from '../../services/api'

const AdminProducts = () => {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [filter, setFilter] = useState('all')
  const [search, setSearch] = useState('')
  const navigate = useNavigate()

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

  useEffect(() => { fetchData() }, [])

  const filtered = useMemo(() => {
    return products
      .filter(p => (filter === 'all' ? true : p.category === filter))
      .filter(p => (search ? (p.name?.toLowerCase() || '').includes(search.toLowerCase()) : true))
  }, [products, filter, search])

  const onDelete = async (p) => {
    if (!window.confirm('Delete this product?')) return
    try {
      await ProductsAPI.delete(p.id)
      await fetchData()
    } catch (e) {
      alert('Delete failed')
    }
  }

  return (
    <div className="admin-products">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h1 className="h5 m-0">Products</h1>
        <Link to="/admin/products/new" className="btn btn-primary">Add Product</Link>
      </div>

      <div className="card p-3 mb-3">
        <div className="row g-3 align-items-end">
          <div className="col-md-3">
            <label className="form-label">Search</label>
            <input className="form-control" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by name" />
          </div>
          <div className="col-md-3">
            <label className="form-label">Category</label>
            <select className="form-select" value={filter} onChange={(e) => setFilter(e.target.value)}>
              <option value="all">All</option>
              <option value="boys">Boys</option>
              <option value="girls">Girls</option>
              <option value="unisex">Unisex</option>
              <option value="new">New Arrivals</option>
            </select>
          </div>
        </div>
      </div>

      <div className="card p-3">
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
                      <button className="btn btn-sm btn-outline-secondary me-2" onClick={() => navigate(`/admin/products/${p.id}`)}>Edit</button>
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
  )
}

export default AdminProducts
