import { db, storage } from './firebase'
import {
  collection,
  doc,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  serverTimestamp
} from 'firebase/firestore'
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage'

const PRODUCTS_COLLECTION = 'products'

export async function listProducts() {
  const snap = await getDocs(collection(db, PRODUCTS_COLLECTION))
  return snap.docs.map(d => ({ id: d.id, ...d.data() }))
}

export async function createProduct(data, file) {
  let imageUrl = data.image || ''
  if (file) {
    const r = ref(storage, `products/${Date.now()}_${file.name}`)
    const uploaded = await uploadBytes(r, file)
    imageUrl = await getDownloadURL(uploaded.ref)
  }
  const payload = {
    ...data,
    price: Number(data.price || 0),
    rating: Number(data.rating || 0),
    isNew: Boolean(data.isNew),
    createdAt: serverTimestamp(),
    image: imageUrl,
  }
  const docRef = await addDoc(collection(db, PRODUCTS_COLLECTION), payload)
  return { id: docRef.id, ...payload }
}

export async function updateProduct(id, data, file) {
  let imageUrl = data.image || ''
  if (file) {
    const r = ref(storage, `products/${Date.now()}_${file.name}`)
    const uploaded = await uploadBytes(r, file)
    imageUrl = await getDownloadURL(uploaded.ref)
  }
  const payload = {
    ...data,
    price: Number(data.price || 0),
    rating: Number(data.rating || 0),
    isNew: Boolean(data.isNew),
    image: imageUrl,
    updatedAt: serverTimestamp(),
  }
  await updateDoc(doc(db, PRODUCTS_COLLECTION, id), payload)
  return { id, ...payload }
}

export async function deleteProduct(id) {
  await deleteDoc(doc(db, PRODUCTS_COLLECTION, id))
}
