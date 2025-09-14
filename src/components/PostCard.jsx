import React from 'react'
import { Link } from 'react-router-dom'

export default function PostCard({ post }) {
  return (
    <article style={{border:'1px solid #ddd', padding:12, borderRadius:8}}>
      <h3><Link to={`/post/${post.id}`}>{post.title}</Link></h3>
      <p><em>Por {post.author}</em></p>
      <p>{post.description || (post.content && post.content.slice(0,150) + '...')}</p>
    </article>
  )
}
