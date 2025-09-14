import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import PostForm from '../components/PostForm'
import { getPost, updatePost } from '../services/api'

export default function EditPost() {
  const { id } = useParams()
  const nav = useNavigate()
  const [initial, setInitial] = useState(null)

  useEffect(() => {
    getPost(id).then(setInitial).catch(()=>{})
  }, [id])

  async function handleSave(data) {
    await updatePost(id, data)
    nav('/admin')
  }

  if (!initial) return <p>Carregando...</p>

  return (
    <div>
      <h1>Editar</h1>
      <PostForm initial={initial} onSubmit={handleSave} />
    </div>
  )
}
