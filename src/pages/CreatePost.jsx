import React from 'react'
import { useNavigate } from 'react-router-dom'
import PostForm from '../components/PostForm'
import { createPost } from '../services/api'

export default function CreatePost() {
  const nav = useNavigate()
  async function handleCreate(data) {
    await createPost(data)
    nav('/')
  }
  return (
    <div>
      <h1>Criar Post</h1>
      <PostForm onSubmit={handleCreate} />
    </div>
  )
}
