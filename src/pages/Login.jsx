import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)
  const { login } = useAuth()
  const nav = useNavigate()

  async function handle(e) {
    e.preventDefault()
    setError(null)
    try {
      await login({ email, password })
      nav('/')
    } catch (err) {
      setError('Falha no login')
    }
  }

  return (
    <div>
      <h1>Login</h1>
      <form onSubmit={handle}>
        <div><label>Email</label><br/><input value={email} onChange={e=>setEmail(e.target.value)} required /></div>
        <div><label>Senha</label><br/><input type="password" value={password} onChange={e=>setPassword(e.target.value)} required /></div>
        {error && <p style={{color:'red'}}>{error}</p>}
        <button type="submit">Entrar</button>
      </form>
    </div>
  )
}
