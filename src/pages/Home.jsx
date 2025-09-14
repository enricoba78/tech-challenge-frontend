import React, { useEffect, useState } from 'react'
import { getPosts } from '../services/api'
import PostCard from '../components/PostCard'

export default function Home() {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [q, setQ] = useState('')

  useEffect(() => {
    getPosts().then(setPosts).catch(()=>{}).finally(()=>setLoading(false))
  }, [])

  const filtered = posts.filter(p =>
    p.title?.toLowerCase().includes(q.toLowerCase()) ||
    p.author?.toLowerCase().includes(q.toLowerCase()) ||
    p.description?.toLowerCase().includes(q.toLowerCase())
  )

  if (loading) return <p>Carregando...</p>

  return (
    <div>
      <h1>Posts</h1>
      <input placeholder="Buscar..." value={q} onChange={e=>setQ(e.target.value)} />
      {filtered.length === 0 ? <p>Nenhum post</p> : filtered.map(p => <PostCard key={p.id} post={p} />)}
    </div>
  )
}
