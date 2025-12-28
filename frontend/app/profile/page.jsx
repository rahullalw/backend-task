'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { getUser, clearAuth, apiRequest } from '@/utils/api'

export default function Profile() {
  const router = useRouter()
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchProfile()
  }, [])

  const fetchProfile = async () => {
    try {
      const response = await apiRequest('/users/profile')
      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Failed to fetch profile')
      }

      setUser(data.user)
    } catch (err) {
      const storedUser = getUser()
      if (storedUser) {
        setUser(storedUser)
      } else {
        setError(err.message)
      }
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = () => {
    clearAuth()
    router.push('/')
  }

  if (loading) {
    return (
      <main style={{ padding: '2rem', textAlign: 'center' }}>
        <p>Loading...</p>
      </main>
    )
  }

  if (!user) {
    return (
      <main style={{ padding: '2rem', textAlign: 'center' }}>
        <p>Please login to view your profile</p>
        <Link href="/login" style={{ marginTop: '1rem', display: 'inline-block' }}>Go to Login</Link>
      </main>
    )
  }

  return (
    <main style={{ padding: '2rem', maxWidth: '600px', margin: '0 auto' }}>
      <h1 style={{ marginBottom: '2rem', textAlign: 'center' }}>User Profile</h1>
      
      <div style={{ border: '1px solid #ccc', borderRadius: '4px', padding: '1.5rem' }}>
        <div style={{ marginBottom: '1rem' }}>
          <strong>Email:</strong> {user.email}
        </div>
        <div style={{ marginBottom: '1rem' }}>
          <strong>Role:</strong> <span style={{ textTransform: 'capitalize' }}>{user.role}</span>
        </div>
        <div style={{ marginBottom: '1rem' }}>
          <strong>User ID:</strong> {user.id}
        </div>
      </div>

      <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
        <Link
          href="/notes"
          style={{
            padding: '0.75rem 1.5rem',
            backgroundColor: '#0070f3',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            textDecoration: 'none',
            display: 'inline-block'
          }}
        >
          My Notes
        </Link>
        {user.role === 'admin' && (
          <Link
            href="/users"
            style={{
              padding: '0.75rem 1.5rem',
              backgroundColor: '#28a745',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              textDecoration: 'none',
              display: 'inline-block'
            }}
          >
            View All Users
          </Link>
        )}
        <button
          onClick={handleLogout}
          style={{
            padding: '0.75rem 1.5rem',
            backgroundColor: '#dc3545',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          Logout
        </button>
      </div>

      <div style={{ marginTop: '1rem', textAlign: 'center' }}>
        <Link href="/">← Back to Home</Link>
      </div>
    </main>
  )
}

