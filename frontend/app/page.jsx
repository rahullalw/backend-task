import Link from 'next/link'

export default function Home() {
  return (
    <main style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto' }}>
      <h1 style={{ textAlign: 'center', marginBottom: '2rem' }}>Welcome to Backend Task</h1>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <Link href="/register" style={{ padding: '1rem', border: '1px solid #ccc', borderRadius: '4px', textAlign: 'center' }}>
          Register
        </Link>
        <Link href="/login" style={{ padding: '1rem', border: '1px solid #ccc', borderRadius: '4px', textAlign: 'center' }}>
          Login
        </Link>
        <Link href="/profile" style={{ padding: '1rem', border: '1px solid #ccc', borderRadius: '4px', textAlign: 'center' }}>
          Profile
        </Link>
        <Link href="/users" style={{ padding: '1rem', border: '1px solid #ccc', borderRadius: '4px', textAlign: 'center' }}>
          Users (Admin)
        </Link>
        <Link href="/notes" style={{ padding: '1rem', border: '1px solid #ccc', borderRadius: '4px', textAlign: 'center' }}>
          Notes
        </Link>
      </div>
    </main>
  )
}

