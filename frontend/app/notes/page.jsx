'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { apiRequest, getUser } from '@/utils/api'

export default function Notes() {
  const router = useRouter()
  const [notes, setNotes] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [editingNote, setEditingNote] = useState(null)
  const [formData, setFormData] = useState({ title: '', content: '' })

  useEffect(() => {
    const user = getUser()
    if (!user) {
      router.push('/login')
      return
    }
    fetchNotes()
  }, [])

  const fetchNotes = async () => {
    try {
      setLoading(true)
      const response = await apiRequest('/notes')
      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Failed to fetch notes')
      }

      setNotes(data.notes || [])
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    try {
      const url = editingNote ? `/notes/${editingNote._id}` : '/notes'
      const method = editingNote ? 'PUT' : 'POST'

      const response = await apiRequest(url, {
        method,
        body: JSON.stringify(formData),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Failed to save note')
      }

      setShowForm(false)
      setEditingNote(null)
      setFormData({ title: '', content: '' })
      fetchNotes()
    } catch (err) {
      setError(err.message)
    }
  }

  const handleEdit = (note) => {
    setEditingNote(note)
    setFormData({ title: note.title, content: note.content })
    setShowForm(true)
  }

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this note?')) {
      return
    }

    try {
      const response = await apiRequest(`/notes/${id}`, {
        method: 'DELETE',
      })

      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.message || 'Failed to delete note')
      }

      fetchNotes()
    } catch (err) {
      setError(err.message)
    }
  }

  const handleCancel = () => {
    setShowForm(false)
    setEditingNote(null)
    setFormData({ title: '', content: '' })
  }

  if (loading) {
    return (
      <main style={{ padding: '2rem', textAlign: 'center' }}>
        <p>Loading notes...</p>
      </main>
    )
  }

  return (
    <main style={{ padding: '2rem', maxWidth: '1000px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1 style={{ margin: 0 }}>My Notes</h1>
        <button
          onClick={() => setShowForm(true)}
          style={{
            padding: '0.75rem 1.5rem',
            backgroundColor: '#0070f3',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            fontSize: '1rem'
          }}
        >
          + New Note
        </button>
      </div>

      {error && (
        <div style={{ 
          color: 'red', 
          padding: '1rem', 
          marginBottom: '1rem', 
          border: '1px solid red', 
          borderRadius: '4px',
          backgroundColor: '#ffe6e6'
        }}>
          {error}
        </div>
      )}

      {showForm && (
        <div style={{
          border: '1px solid #ccc',
          borderRadius: '4px',
          padding: '1.5rem',
          marginBottom: '2rem',
          backgroundColor: '#f9f9f9'
        }}>
          <h2 style={{ marginTop: 0 }}>
            {editingNote ? 'Edit Note' : 'Create New Note'}
          </h2>
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div>
              <label htmlFor="title" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>
                Title:
              </label>
              <input
                type="text"
                id="title"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                required
                maxLength={200}
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  border: '1px solid #ccc',
                  borderRadius: '4px',
                  fontSize: '1rem'
                }}
              />
            </div>
            <div>
              <label htmlFor="content" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>
                Content:
              </label>
              <textarea
                id="content"
                value={formData.content}
                onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                required
                rows={6}
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  border: '1px solid #ccc',
                  borderRadius: '4px',
                  fontSize: '1rem',
                  fontFamily: 'inherit',
                  resize: 'vertical'
                }}
              />
            </div>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <button
                type="submit"
                style={{
                  padding: '0.75rem 1.5rem',
                  backgroundColor: '#28a745',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  fontSize: '1rem'
                }}
              >
                {editingNote ? 'Update' : 'Create'}
              </button>
              <button
                type="button"
                onClick={handleCancel}
                style={{
                  padding: '0.75rem 1.5rem',
                  backgroundColor: '#6c757d',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  fontSize: '1rem'
                }}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {notes.length === 0 ? (
        <div style={{
          textAlign: 'center',
          padding: '3rem',
          border: '1px solid #ccc',
          borderRadius: '4px',
          backgroundColor: '#f9f9f9'
        }}>
          <p style={{ fontSize: '1.2rem', color: '#666' }}>No notes yet. Create your first note!</p>
        </div>
      ) : (
        <div style={{ display: 'grid', gap: '1rem' }}>
          {notes.map((note) => (
            <div
              key={note._id}
              style={{
                border: '1px solid #ccc',
                borderRadius: '4px',
                padding: '1.5rem',
                backgroundColor: 'white',
                boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '1rem' }}>
                <h2 style={{ margin: 0, color: '#333' }}>{note.title}</h2>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <button
                    onClick={() => handleEdit(note)}
                    style={{
                      padding: '0.5rem 1rem',
                      backgroundColor: '#0070f3',
                      color: 'white',
                      border: 'none',
                      borderRadius: '4px',
                      cursor: 'pointer',
                      fontSize: '0.875rem'
                    }}
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(note._id)}
                    style={{
                      padding: '0.5rem 1rem',
                      backgroundColor: '#dc3545',
                      color: 'white',
                      border: 'none',
                      borderRadius: '4px',
                      cursor: 'pointer',
                      fontSize: '0.875rem'
                    }}
                  >
                    Delete
                  </button>
                </div>
              </div>
              <p style={{ 
                margin: '0.5rem 0', 
                color: '#555', 
                whiteSpace: 'pre-wrap',
                lineHeight: '1.6'
              }}>
                {note.content}
              </p>
              <div style={{ 
                marginTop: '1rem', 
                fontSize: '0.875rem', 
                color: '#999',
                borderTop: '1px solid #eee',
                paddingTop: '0.5rem'
              }}>
                Created: {new Date(note.createdAt).toLocaleString()}
                {note.updatedAt !== note.createdAt && (
                  <span> • Updated: {new Date(note.updatedAt).toLocaleString()}</span>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      <div style={{ marginTop: '2rem', textAlign: 'center' }}>
        <Link href="/profile" style={{ color: '#0070f3', textDecoration: 'none' }}>
          ← Back to Profile
        </Link>
      </div>
    </main>
  )
}

