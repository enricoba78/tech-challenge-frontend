import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getPosts, deletePost } from '../services/api'

export default function Admin() {
  const [posts, setPosts] = useState([])

  async function load() {
    const data = await getPosts()
    setPosts(data)
  }

  useEffect(()=>{ load() }, [])

  async function handleDelete(id) {
    if (!confirm('Confirma excluir?')) return
    await deletePost(id)
    load()
  }

  return (
    <div>
      <h1>Admin</h1>
      <table>
        <thead><tr><th>Título</th><th>Autor</th><th>Ações</th></tr></thead>
        <tbody>
          {posts.map(p => (
            <tr key={p.id}>
              <td>{p.title}</td>
              <td>{p.author}</td>
              <td>
                <Link to={`/edit/${p.id}`}>Editar</Link> | 
                <button onClick={()=>handleDelete(p.id)}>Excluir</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
