const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000'

function getToken() {
  return localStorage.getItem('token') || ''
}

export async function apiFetch(path, { method = 'GET', body, headers = {}, auth = false } = {}) {
  const init = {
    method,
    headers: {
      'Content-Type': body instanceof FormData ? undefined : 'application/json',
      ...headers,
    },
    body: body instanceof FormData ? body : body ? JSON.stringify(body) : undefined,
  }
  if (auth) {
    const token = getToken()
    if (token) {
      init.headers = init.headers || {}
      init.headers['Authorization'] = `Bearer ${token}`
    }
  }
  // If FormData, let browser set content-type boundary
  if (body instanceof FormData) {
    delete init.headers['Content-Type']
  }

  const res = await fetch(`${BASE_URL}${path}`, init)
  if (!res.ok) {
    let msg = 'Request failed'
    try { const data = await res.json(); msg = data.error || msg } catch {}
    throw new Error(msg)
  }
  const contentType = res.headers.get('content-type') || ''
  return contentType.includes('application/json') ? res.json() : res.text()
}

// Auth
export async function login(email, password) {
  const data = await apiFetch('/auth/login', { method: 'POST', body: { email, password } })
  localStorage.setItem('token', data.token)
  return data
}

export function logout() {
  localStorage.removeItem('token')
}

// Products
export const ProductsAPI = {
  list: () => apiFetch('/products'),
  get: (id) => apiFetch(`/products/${id}`),
  create: (data) => apiFetch('/products', { method: 'POST', body: data, auth: true }),
  update: (id, data) => apiFetch(`/products/${id}`, { method: 'PUT', body: data, auth: true }),
  delete: (id) => apiFetch(`/products/${id}`, { method: 'DELETE', auth: true }),
}

export async function uploadImage(file) {
  const fd = new FormData()
  fd.append('file', file)
  return apiFetch('/upload', { method: 'POST', body: fd, auth: true })
}

// Orders
export const OrdersAPI = {
  create: (order) => apiFetch('/orders', { method: 'POST', body: order }),
  list: () => apiFetch('/orders', { auth: true }),
  updateStatus: (id, status) => apiFetch(`/orders/${id}`, { method: 'PUT', body: { status }, auth: true }),
  delete: (id) => apiFetch(`/orders/${id}`, { method: 'DELETE', auth: true }),
}
