"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/contexts/auth-context"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export default function Header() {
  const [isHovered, setIsHovered] = useState(false)
  const { user, isAuthenticated, logout } = useAuth()
  const router = useRouter()

  const handleLogout = () => {
    logout()
    router.push("/login")
  }

  return (
    <header className="sticky top-0 z-40 border-b border-border/30 bg-background/40 backdrop-blur-xl transition-all">
      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex-1"></div>
          <div className="flex-1"></div>
          <div className="flex-1 flex justify-end">
            {isAuthenticated && user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" className="gap-2">
                    <span className="text-lg">👤</span>
                    <span className="hidden sm:inline">{user.name}</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuLabel>
                    <div>
                      <p className="font-medium">{user.name}</p>
                      <p className="text-xs text-muted-foreground font-normal">{user.email}</p>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  {user.role === "admin" && (
                    <DropdownMenuItem onClick={() => router.push("/admin")}>
                      🔐 Admin Dashboard
                    </DropdownMenuItem>
                  )}
                  <DropdownMenuItem onClick={() => router.push("/")}>
                    ✨ Skin Analyzer
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => router.push("/ingredients")}>
                    📚 Ingredients Encyclopedia
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleLogout} className="text-destructive focus:text-destructive">
                    Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <div className="flex gap-2">
                <Button variant="ghost" onClick={() => router.push("/login")}>
                  Sign In
                </Button>
                <Button onClick={() => router.push("/register")}>
                  Sign Up
                </Button>
              </div>
            )}
          </div>
        </div>
        
        <div className="flex flex-col items-center justify-center gap-3">
          <div
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className="text-5xl transition-transform duration-300"
            style={{
              transform: isHovered ? "scale(1.1) rotate(12deg)" : "scale(1) rotate(0deg)",
            }}
          >
            ✨
          </div>
          <div className="text-center">
            <h1 className="text-4xl sm:text-5xl font-light tracking-tight text-foreground mb-1">Skeenify</h1>
            <p className="text-sm sm:text-base text-muted-foreground font-light">
              A system to enrich your knowledge about your personal skincare!
            </p>
          </div>
        </div>
      </div>
    </header>
  )
}
