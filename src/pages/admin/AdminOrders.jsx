import React, { useEffect, useState } from 'react'
import { OrdersAPI } from '../../services/api'

const AdminOrders = () => {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [selected, setSelected] = useState(null)

  const fetchOrders = async () => {
    setLoading(true)
    setError('')
    try {
      const list = await OrdersAPI.list()
      setOrders(Array.isArray(list) ? list : [])
    } catch (e) {
      setError('Failed to load orders')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchOrders() }, [])

  return (
    <div className="admin-orders">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h1 className="h5 m-0">Orders</h1>
        <button className="btn btn-outline-secondary btn-sm" onClick={fetchOrders}>Refresh</button>
      </div>
      <div className="card p-3">
        {error && <div className="alert alert-danger">{error}</div>}
        {loading ? (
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
                  <th>Status</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {orders.map(o => (
                  <tr key={o.id}>
                    <td style={{ maxWidth: 180 }}>
                      <code title={o.id}>…{String(o.id).slice(-6)}</code>
                    </td>
                    <td>
                      <div>{o.customer?.firstName} {o.customer?.lastName}</div>
                      <div className="text-muted" style={{ fontSize: 12 }}>{o.customer?.email}</div>
                    </td>
                    <td>{new Date(o.createdAt).toLocaleString()}</td>
                    <td>${Number(o.total || 0).toFixed(2)}</td>
                    <td>
                      <div style={{ maxWidth: 360 }}>
                        {o.items?.map((it, idx) => (
                          <div key={idx} className="d-flex align-items-center gap-2 mb-1">
                            {it.image && <img src={it.image} alt={it.name} style={{ width: 28, height: 28, objectFit: 'cover', borderRadius: 4 }} />}
                            <span>{it.name}</span>
                          </div>
                        ))}
                      </div>
                    </td>
                    <td><span className="badge bg-primary">{o.status || 'new'}</span></td>
                    <td className="text-end">
                      <div className="btn-group" role="group">
                        <button className="btn btn-sm btn-outline-primary" title="Details" onClick={() => setSelected(o)}>🔍</button>
                        {o.status !== 'delivered' && (
                          <button
                            className="btn btn-sm btn-outline-success"
                            title="Mark Delivered"
                            onClick={async () => {
                              try {
                                await OrdersAPI.updateStatus(o.id, 'delivered')
                                await fetchOrders()
                              } catch (e) {
                                alert('Failed to update order')
                              }
                            }}
                          >✅</button>
                        )}
                        <button
                          className="btn btn-sm btn-outline-danger"
                          title="Delete"
                          onClick={async () => {
                            if (!window.confirm('Delete this order?')) return
                            try {
                              await OrdersAPI.delete(o.id)
                              await fetchOrders()
                            } catch (e) {
                              alert('Failed to delete order')
                            }
                          }}
                        >🗑️</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Order Details Modal */}
      {selected && (
        <div className="modal fade show" style={{ display: 'block', background: 'rgba(0,0,0,0.4)' }}>
          <div className="modal-dialog modal-lg modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Order Details</h5>
                <button type="button" className="btn-close" onClick={() => setSelected(null)}></button>
              </div>
              <div className="modal-body">
                <div className="mb-3">
                  <div><strong>Order ID:</strong> <code>{selected.id}</code></div>
                  <div><strong>Date:</strong> {new Date(selected.createdAt).toLocaleString()}</div>
                  <div><strong>Status:</strong> <span className="badge bg-primary">{selected.status || 'new'}</span></div>
                </div>
                <div className="row g-3 mb-3">
                  <div className="col-md-6">
                    <div className="card p-3 h-100">
                      <h6 className="mb-2">Customer</h6>
                      <div>{selected.customer?.firstName} {selected.customer?.lastName}</div>
                      <div className="text-muted" style={{ fontSize: 12 }}>{selected.customer?.email}</div>
                      <div className="text-muted" style={{ fontSize: 12 }}>{selected.customer?.phone}</div>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="card p-3 h-100">
                      <h6 className="mb-2">Shipping</h6>
                      <div>{selected.customer?.address}</div>
                      <div>{selected.customer?.city}, {selected.customer?.state} {selected.customer?.zipCode}</div>
                      <div className="text-muted" style={{ fontSize: 12 }}>Payment: {selected.paymentMethod}</div>
                    </div>
                  </div>
                </div>
                <div className="card p-3">
                  <h6 className="mb-3">Items</h6>
                  {selected.items?.map((it, idx) => (
                    <div key={idx} className="d-flex align-items-center justify-content-between mb-2">
                      <div className="d-flex align-items-center gap-2">
                        {it.image && <img src={it.image} alt={it.name} style={{ width: 40, height: 40, objectFit: 'cover', borderRadius: 6 }} />}
                        <div>
                          <div>{it.name}</div>
                          <div className="text-muted" style={{ fontSize: 12 }}>
                            Qty: {it.quantity}
                            {it.selectedSize ? ` • Size: ${it.selectedSize}` : ''}
                            {it.selectedColor ? ` • Color: ${it.selectedColor}` : ''}
                          </div>
                        </div>
                      </div>
                      <div>${Number(it.price || 0).toFixed(2)}</div>
                    </div>
                  ))}
                  <hr />
                  <div className="d-flex justify-content-end gap-4">
                    <div><strong>Subtotal:</strong> ${Number(selected.subtotal || 0).toFixed(2)}</div>
                    <div><strong>Tax:</strong> ${Number(selected.tax || 0).toFixed(2)}</div>
                    <div><strong>Total:</strong> ${Number(selected.total || 0).toFixed(2)}</div>
                  </div>
                </div>
              </div>
              <div className="modal-footer">
                <button className="btn btn-secondary" onClick={() => setSelected(null)}>Close</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default AdminOrders
