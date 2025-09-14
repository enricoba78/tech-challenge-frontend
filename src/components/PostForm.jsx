import React, { useState, useEffect } from 'react'

export default function PostForm({ initial = { title:'', author:'', content:'' }, onSubmit }) {
  const [form, setForm] = useState(initial)

  useEffect(()=> setForm(initial), [initial])

  function handleChange(e) {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  function submit(e) {
    e.preventDefault()
    onSubmit(form)
  }

  return (
    <form onSubmit={submit}>
      <div>
        <label>Título</label><br/>
        <input name="title" value={form.title} onChange={handleChange} required />
      </div>
      <div>
        <label>Autor</label><br/>
        <input name="author" value={form.author} onChange={handleChange} required />
      </div>
      <div>
        <label>Conteúdo</label><br/>
        <textarea name="content" value={form.content} onChange={handleChange} rows={8} required />
      </div>
      <button type="submit">Salvar</button>
    </form>
  )
}
