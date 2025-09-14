// src/services/api.js
import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3001',
  headers: { 'Content-Type': 'application/json' }
})

api.interceptors.request.use(cfg => {
  const token = localStorage.getItem('token')
  if (token) cfg.headers.Authorization = `Bearer ${token}`
  return cfg
})

export async function getPosts() {
  const res = await api.get('/posts')
  return res.data
}

export async function getPost(id) {
  const res = await api.get(`/posts/${id}`)
  return res.data
}

export async function createPost(payload) {
  const res = await api.post('/posts', payload)
  return res.data
}

export async function updatePost(id, payload) {
  const res = await api.put(`/posts/${id}`, payload)
  return res.data
}

export async function deletePost(id) {
  const res = await api.delete(`/posts/${id}`)
  return res.data
}

export async function loginRequest(credentials) {
  const res = await api.post('/auth/login', credentials)
  return res.data
}

export default api
