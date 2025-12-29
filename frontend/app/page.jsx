import Link from 'next/link'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'

export default function Home() {
  return (
    <main className="flex-1 flex items-center justify-center p-4 md:p-8">
      <div className="w-full max-w-4xl space-y-8">
        <div className="text-center space-y-4">
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight">
            <span className="gradient-text">Welcome to Backend Task</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A modern, beautiful note-taking application built with Next.js and Express
          </p>
        </div>
        
        <div className="grid gap-6 md:grid-cols-2">
          <Card className="card-hover shadow-glow border-2 border-transparent hover:border-primary/20">
            <CardHeader>
              <CardTitle className="text-xl">Get Started</CardTitle>
              <CardDescription>Create a new account to begin</CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild className="w-full shadow-md hover:shadow-lg" size="lg">
                <Link href="/register">Register</Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="card-hover shadow-glow border-2 border-transparent hover:border-primary/20">
            <CardHeader>
              <CardTitle className="text-xl">Sign In</CardTitle>
              <CardDescription>Access your existing account</CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild className="w-full shadow-md hover:shadow-lg" size="lg" variant="outline">
                <Link href="/login">Login</Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="card-hover shadow-glow border-2 border-transparent hover:border-primary/20">
            <CardHeader>
              <CardTitle className="text-xl">My Profile</CardTitle>
              <CardDescription>View and manage your profile</CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild className="w-full shadow-md hover:shadow-lg" size="lg" variant="secondary">
                <Link href="/profile">Profile</Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="card-hover shadow-glow border-2 border-transparent hover:border-primary/20">
            <CardHeader>
              <CardTitle className="text-xl">My Notes</CardTitle>
              <CardDescription>Create and manage your notes</CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild className="w-full shadow-md hover:shadow-lg" size="lg" variant="secondary">
                <Link href="/notes">Notes</Link>
              </Button>
            </CardContent>
          </Card>
        </div>

        <Separator className="my-8" />

        <Card className="card-hover shadow-glow-lg border-2 border-primary/10 bg-linear-to-br from-primary/5 to-primary/10">
          <CardHeader>
            <CardTitle className="text-xl">Admin Panel</CardTitle>
            <CardDescription>Manage all users (Admin only)</CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild className="w-full shadow-md hover:shadow-lg" variant="outline" size="lg">
              <Link href="/users">View All Users</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </main>
  )
}

