import React from 'react'
import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <nav style={{ padding: '10px', background: '#eee' }}>
      <Link to="/">Home</Link> |{' '}
      <Link to="/create">Criar Post</Link> |{' '}
      <Link to="/admin">Admin</Link> |{' '}
      <Link to="/login">Login</Link>
    </nav>
  )
}

export default Navbar
