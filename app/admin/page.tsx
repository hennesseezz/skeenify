"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/contexts/auth-context"
import { DUMMY_USERS } from "@/lib/auth"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

export default function AdminDashboard() {
  const router = useRouter()
  const { user, logout, isLoading } = useAuth()
  const [isChecking, setIsChecking] = useState(true)

  useEffect(() => {
    if (!isLoading) {
      if (!user) {
        router.push("/login")
      } else if (user.role !== "admin") {
        router.push("/")
      } else {
        setIsChecking(false)
      }
    }
  }, [user, isLoading, router])

  const handleLogout = () => {
    logout()
    router.push("/login")
  }

  if (isLoading || isChecking || !user) {
    return (
      <div className="min-h-screen bg-linear-to-b from-background via-background to-secondary/5 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4 animate-pulse">✨</div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    )
  }

  const stats = [
    { label: "Total Users", value: DUMMY_USERS.length, icon: "👥" },
    { label: "Regular Users", value: DUMMY_USERS.filter(u => u.role === "user").length, icon: "👤" },
    { label: "Administrators", value: DUMMY_USERS.filter(u => u.role === "admin").length, icon: "🔐" },
    { label: "Active Sessions", value: "1", icon: "⚡" },
  ]

  return (
    <main className="min-h-screen bg-linear-to-b from-background via-background to-secondary/5">
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute top-0 -left-32 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 -right-32 w-96 h-96 bg-accent/5 rounded-full blur-3xl"></div>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-border/30 bg-background/40 backdrop-blur-xl">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="text-4xl">🔐</div>
              <div>
                <h1 className="text-3xl font-light tracking-tight text-foreground">Admin Dashboard</h1>
                <p className="text-sm text-muted-foreground">Welcome back, {user.name}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline" onClick={() => router.push("/")}>
                ← Back to App
              </Button>
              <Button variant="destructive" onClick={handleLogout}>
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="slide-in-up space-y-8">
          {/* Stats Grid */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat, index) => (
              <Card key={index} className="border-border/40 backdrop-blur-sm">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardDescription>{stat.label}</CardDescription>
                    <span className="text-2xl">{stat.icon}</span>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-light">{stat.value}</div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Users Table */}
          <Card className="border-border/40 backdrop-blur-sm">
            <CardHeader>
              <CardTitle>User Management</CardTitle>
              <CardDescription>
                Manage all users registered in the system
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border border-border/40">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>ID</TableHead>
                      <TableHead>Name</TableHead>
                      <TableHead>Email</TableHead>
                      <TableHead>Role</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {DUMMY_USERS.map((u) => (
                      <TableRow key={u.id}>
                        <TableCell className="font-mono text-sm">{u.id}</TableCell>
                        <TableCell className="font-medium">{u.name}</TableCell>
                        <TableCell className="text-muted-foreground">{u.email}</TableCell>
                        <TableCell>
                          <Badge variant={u.role === "admin" ? "default" : "secondary"}>
                            {u.role === "admin" ? "🔐 Admin" : "👤 User"}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <Button variant="ghost" size="sm">
                            View
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>

          {/* System Info */}
          <Card className="border-border/40 backdrop-blur-sm">
            <CardHeader>
              <CardTitle>System Information</CardTitle>
              <CardDescription>
                Current system status and configuration
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <p className="text-sm font-medium text-muted-foreground mb-1">Application</p>
                  <p className="text-lg">Skeenify v1.0</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground mb-1">Environment</p>
                  <p className="text-lg">Development</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground mb-1">Database</p>
                  <p className="text-lg">In-Memory (Demo)</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground mb-1">Auth Method</p>
                  <p className="text-lg">Local Storage</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  )
}
