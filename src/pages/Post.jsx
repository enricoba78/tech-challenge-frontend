import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { getPost } from '../services/api'

export default function Post() {
  const { id } = useParams()
  const [post, setPost] = useState(null)

  useEffect(() => {
    getPost(id).then(setPost).catch(()=>{})
  }, [id])

  if (!post) return <p>Carregando...</p>

  return (
    <article>
      <h1>{post.title}</h1>
      <p><em>Por {post.author}</em></p>
      <div style={{whiteSpace:'pre-wrap'}}>{post.content}</div>
    </article>
  )
}
