// Simple Express backend with JWT auth, products CRUD, and image upload
import express from 'express'
import cors from 'cors'
import multer from 'multer'
import path from 'path'
import { fileURLToPath } from 'url'
import { Low } from 'lowdb'
import { JSONFile } from 'lowdb/node'
import { nanoid } from 'nanoid'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const app = express()
const PORT = process.env.PORT || 4000
const JWT_SECRET = process.env.JWT_SECRET || 'dev_secret_change_me'

app.use(cors())
app.use(express.json())
app.use('/uploads', express.static(path.join(__dirname, 'uploads')))

// LowDB setup
const dbFile = path.join(__dirname, 'db.json')
const adapter = new JSONFile(dbFile)
const db = new Low(adapter, { users: [], products: [], orders: [] })
await db.read()
if (!db.data) db.data = { users: [], products: [], orders: [] }

// Seed default admin if missing
if (!db.data.users.find(u => u.email === 'admin@example.com')) {
  const hash = bcrypt.hashSync('admin123', 10)
  db.data.users.push({ id: nanoid(), email: 'admin@example.com', password: hash })
  await db.write()
}

// Multer for uploads
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, path.join(__dirname, 'uploads'))
  },
  filename: function (req, file, cb) {
    const ext = path.extname(file.originalname)
    cb(null, `${Date.now()}_${nanoid()}${ext}`)
  }
})
const upload = multer({ storage })

// Auth middleware
function auth(req, res, next) {
  const hdr = req.headers.authorization || ''
  const token = hdr.startsWith('Bearer ') ? hdr.slice(7) : ''
  if (!token) return res.status(401).json({ error: 'Unauthorized' })
  try {
    const payload = jwt.verify(token, JWT_SECRET)
    req.user = payload
    next()
  } catch (e) {
    return res.status(401).json({ error: 'Invalid token' })
  }
}

// Routes
app.post('/auth/login', async (req, res) => {
  const { email, password } = req.body || {}
  const user = db.data.users.find(u => u.email === email)
  if (!user) return res.status(401).json({ error: 'Invalid credentials' })
  const ok = bcrypt.compareSync(password, user.password)
  if (!ok) return res.status(401).json({ error: 'Invalid credentials' })
  const token = jwt.sign({ sub: user.id, email: user.email }, JWT_SECRET, { expiresIn: '7d' })
  res.json({ token })
})

app.get('/products', async (req, res) => {
  res.json(db.data.products)
})

app.get('/products/:id', async (req, res) => {
  const p = db.data.products.find(p => p.id === req.params.id)
  if (!p) return res.status(404).json({ error: 'Not found' })
  res.json(p)
})

app.post('/products', auth, async (req, res) => {
  const body = req.body || {}
  const product = {
    id: nanoid(),
    name: body.name || '',
    price: Number(body.price || 0),
    image: body.image || '',
    category: body.category || 'boys',
    isNew: !!body.isNew,
    sizes: Array.isArray(body.sizes) ? body.sizes : [],
    colors: Array.isArray(body.colors) ? body.colors : [],
    rating: Number(body.rating || 0),
    brand: body.brand || '',
    createdAt: Date.now()
  }
  db.data.products.push(product)
  await db.write()
  res.status(201).json(product)
})

app.put('/products/:id', auth, async (req, res) => {
  const idx = db.data.products.findIndex(p => p.id === req.params.id)
  if (idx === -1) return res.status(404).json({ error: 'Not found' })
  const body = req.body || {}
  const updated = {
    ...db.data.products[idx],
    ...body,
    price: Number(body.price ?? db.data.products[idx].price),
    rating: Number(body.rating ?? db.data.products[idx].rating),
    isNew: body.isNew ?? db.data.products[idx].isNew,
    sizes: Array.isArray(body.sizes) ? body.sizes : db.data.products[idx].sizes,
    colors: Array.isArray(body.colors) ? body.colors : db.data.products[idx].colors,
    updatedAt: Date.now()
  }
  db.data.products[idx] = updated
  await db.write()
  res.json(updated)
})

app.delete('/products/:id', auth, async (req, res) => {
  const before = db.data.products.length
  db.data.products = db.data.products.filter(p => p.id !== req.params.id)
  if (db.data.products.length === before) return res.status(404).json({ error: 'Not found' })
  await db.write()
  res.status(204).end()
})

app.post('/upload', auth, upload.single('file'), (req, res) => {
  const fileUrl = `${req.protocol}://${req.get('host')}/uploads/${req.file.filename}`
  res.json({ url: fileUrl })
})

// Orders
app.post('/orders', async (req, res) => {
  try {
    console.log('POST /orders hit')
    const body = req.body || {}
    const items = Array.isArray(body.items) ? body.items : []
    if (items.length === 0) return res.status(400).json({ error: 'No items' })
    // sanitize items
    const cleanItems = items.map(it => ({
      id: String(it.id || ''),
      name: String(it.name || ''),
      price: Number(it.price || 0),
      quantity: Number(it.quantity || 0),
      image: it.image || '',
      selectedSize: it.selectedSize || '',
      selectedColor: it.selectedColor || ''
    }))
    const id = nanoid()
    const order = {
      id,
      items: cleanItems,
      customer: body.customer || {},
      paymentMethod: body.paymentMethod || 'card',
      subtotal: Number(body.subtotal || 0),
      tax: Number(body.tax || 0),
      total: Number(body.total || 0),
      createdAt: Date.now(),
      status: 'new'
    }
    if (!db.data.orders) db.data.orders = []
    db.data.orders.push(order)
    await db.write()
    return res.status(201).json(order)
  } catch (err) {
    console.error('Error in POST /orders:', err)
    return res.status(500).json({ error: 'Failed to create order' })
  }
})

app.get('/orders', auth, async (req, res) => {
  res.json(db.data.orders.sort((a,b) => b.createdAt - a.createdAt))
})

// Update order status
app.put('/orders/:id', auth, async (req, res) => {
  const { id } = req.params
  const { status } = req.body || {}
  const allowed = ['new', 'processing', 'delivered', 'cancelled']
  if (status && !allowed.includes(status)) return res.status(400).json({ error: 'Invalid status' })
  const idx = db.data.orders.findIndex(o => o.id === id)
  if (idx === -1) return res.status(404).json({ error: 'Not found' })
  db.data.orders[idx] = { ...db.data.orders[idx], ...(status ? { status } : {}) }
  await db.write()
  res.json(db.data.orders[idx])
})

// Delete order
app.delete('/orders/:id', auth, async (req, res) => {
  const { id } = req.params
  const before = db.data.orders.length
  db.data.orders = db.data.orders.filter(o => o.id !== id)
  if (db.data.orders.length === before) return res.status(404).json({ error: 'Not found' })
  await db.write()
  res.status(204).end()
})

// Health check
app.get('/health', (req, res) => {
  res.json({ ok: true, products: db.data.products.length, orders: db.data.orders.length })
})

app.listen(PORT, () => {
  console.log(`API running on http://localhost:${PORT}`)
})
