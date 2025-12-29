'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { getUser, clearAuth, apiRequest } from '@/utils/api'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Skeleton } from '@/components/ui/skeleton'
import { Separator } from '@/components/ui/separator'
import { FileText, Users, LogOut, ArrowLeft, User } from 'lucide-react'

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
      setError('')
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
      <main className="flex-1 flex items-center justify-center p-4">
        <Card className="w-full max-w-2xl">
          <CardHeader>
            <Skeleton className="h-8 w-48" />
          </CardHeader>
          <CardContent className="space-y-4">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
          </CardContent>
        </Card>
      </main>
    )
  }

  if (!user) {
    return (
      <main className="flex-1 flex items-center justify-center p-4">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle>Access Denied</CardTitle>
            <CardDescription>Please login to view your profile</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Alert>
              <AlertDescription>You need to be logged in to view your profile.</AlertDescription>
            </Alert>
            <Button asChild className="w-full">
              <Link href="/login">Go to Login</Link>
            </Button>
            <Button asChild variant="outline" className="w-full">
              <Link href="/">← Back to Home</Link>
            </Button>
          </CardContent>
        </Card>
      </main>
    )
  }

  return (
    <main className="flex-1 container mx-auto p-4 md:p-6 lg:p-8 max-w-4xl">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center gap-4">
          <Button asChild variant="ghost" size="icon">
            <Link href="/">
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </Button>
          <div>
            <h1 className="text-4xl font-bold tracking-tight">
              <span className="gradient-text">User Profile</span>
            </h1>
            <p className="text-muted-foreground text-lg">Manage your account and preferences</p>
          </div>
        </div>

        {/* Error Alert */}
        {error && (
          <Alert variant="destructive">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {/* Profile Card */}
        <Card className="shadow-glow-lg border-2">
          <CardHeader>
            <div className="flex items-center gap-4">
              <div className="h-16 w-16 rounded-full bg-linear-to-br from-primary/20 to-primary/10 flex items-center justify-center shadow-md">
                <User className="h-8 w-8 text-primary" />
              </div>
              <div>
                <CardTitle className="text-2xl">{user.email}</CardTitle>
                <CardDescription className="capitalize text-base">{user.role}</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Separator className="my-4" />
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-muted-foreground">Email</span>
                <span className="text-sm">{user.email}</span>
              </div>
              <Separator />
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-muted-foreground">Role</span>
                <span className="text-sm capitalize">{user.role}</span>
              </div>
              <Separator />
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-muted-foreground">User ID</span>
                <span className="text-sm font-mono text-muted-foreground">{user.id || user._id}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="grid gap-4 md:grid-cols-2">
          <Card className="card-hover shadow-glow border-2 border-transparent hover:border-primary/20 cursor-pointer">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-xl">
                <FileText className="h-5 w-5" />
                My Notes
              </CardTitle>
              <CardDescription>View and manage your notes</CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild className="w-full shadow-md hover:shadow-lg transition-all">
                <Link href="/notes">
                  <FileText className="mr-2 h-4 w-4" />
                  Go to Notes
                </Link>
              </Button>
            </CardContent>
          </Card>

          {user.role === 'admin' && (
            <Card className="card-hover shadow-glow border-2 border-transparent hover:border-primary/20 cursor-pointer">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-xl">
                  <Users className="h-5 w-5" />
                  All Users
                </CardTitle>
                <CardDescription>Manage all users (Admin only)</CardDescription>
              </CardHeader>
              <CardContent>
                <Button asChild className="w-full shadow-md hover:shadow-lg transition-all" variant="secondary">
                  <Link href="/users">
                    <Users className="mr-2 h-4 w-4" />
                    View Users
                  </Link>
                </Button>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Logout Button */}
        <Card>
          <CardContent className="pt-6">
            <Button
              onClick={handleLogout}
              variant="destructive"
              className="w-full"
              size="lg"
            >
              <LogOut className="mr-2 h-4 w-4" />
              Logout
            </Button>
          </CardContent>
        </Card>
      </div>
    </main>
  )
}
