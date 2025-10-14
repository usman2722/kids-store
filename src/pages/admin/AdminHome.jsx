import React, { useEffect, useState } from 'react'
import { ProductsAPI, OrdersAPI } from '../../services/api'

const KPI = ({ title, value, subtitle, icon }) => (
  <div className="col-md-6 col-lg-4">
    <div className="card p-3">
      <div className="d-flex align-items-center">
        <div className="me-3" style={{ fontSize: 28 }}>{icon}</div>
        <div>
          <div className="text-muted" style={{ fontSize: 12 }}>{title}</div>
          <div className="h4 m-0">{value}</div>
          {subtitle && <div className="text-muted" style={{ fontSize: 12 }}>{subtitle}</div>}
        </div>
      </div>
    </div>
  </div>
)

const AdminHome = () => {
  const [counts, setCounts] = useState({ products: 0, orders: 0 })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let mounted = true
    ;(async () => {
      setLoading(true)
      try {
        const [plist, olist] = await Promise.all([
          ProductsAPI.list(),
          OrdersAPI.list().catch(() => [])
        ])
        if (mounted) setCounts({ products: (plist || []).length, orders: (olist || []).length })
      } finally {
        if (mounted) setLoading(false)
      }
    })()
    return () => { mounted = false }
  }, [])

  return (
    <div className="admin-dashboard-home">
      <h1 className="h4 mb-4">Dashboard</h1>
      <div className="row g-3">
        <KPI title="Total Products" value={loading ? '—' : counts.products} icon="🧸" />
        <KPI title="Total Orders" value={loading ? '—' : counts.orders} icon="🧾" />
        <KPI title="Revenue (demo)" value="$0.00" subtitle="Connect payments to enable" icon="💳" />
      </div>
    </div>
  )
}

export default AdminHome
