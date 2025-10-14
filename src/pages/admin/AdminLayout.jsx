import React from 'react'
import { NavLink, Outlet, Link, useNavigate, useLocation } from 'react-router-dom'
import { logout } from '../../services/api'
import './admin.css'

const AdminLayout = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const doLogout = () => { logout(); navigate('/admin/login', { replace: true }) }
  // Only exact /admin/products should highlight Products; /admin/products/new should not

  return (
    <section className="py-5 admin-page" style={{ paddingTop: '100px' }}>
      <div className="container-fluid">
        <div className="row g-4">
          {/* Sidebar */}
          <aside className="col-12 col-md-4 col-lg-3 admin-sidebar admin-sidebar-dark">
            <div className="p-3">
              <h2 className="h5 sidebar-title text-white">Admin</h2>
              <nav className="list-group sidebar-menu">
                <NavLink end to="/admin" className={({isActive}) => `list-group-item list-group-item-action ${isActive?'active':''}`}>
                  <span className="me-2">🏠</span> Dashboard
                </NavLink>
                <NavLink end to="/admin/products" className={({isActive}) => `list-group-item list-group-item-action ${isActive?'active':''}`}>
                  <span className="me-2">🧸</span> Products
                </NavLink>
                <NavLink to="/admin/products/new" className={({isActive}) => `list-group-item list-group-item-action ${isActive?'active':''}`}>
                  <span className="me-2">➕</span> Add Product
                </NavLink>
                <NavLink to="/admin/orders" className={({isActive}) => `list-group-item list-group-item-action ${isActive?'active':''}`}>
                  <span className="me-2">🧾</span> Orders
                </NavLink>
                <Link to="/" className="list-group-item list-group-item-action"><span className="me-2">🌐</span> View Website</Link>
                <button className="list-group-item list-group-item-action text-danger" onClick={doLogout}><span className="me-2">🚪</span> Sign out</button>
              </nav>
            </div>
          </aside>

          {/* Content */}
          <main className="col-12 col-md-8 col-lg-9 admin-content">
            <Outlet />
          </main>
        </div>
      </div>
    </section>
  )
}

export default AdminLayout
