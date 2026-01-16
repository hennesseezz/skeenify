// Authentication utilities and dummy user data

export interface User {
  id: string
  email: string
  password: string
  name: string
  role: "user" | "admin"
}

// Dummy users - In production, this would be in a database
export const DUMMY_USERS: User[] = [
  {
    id: "1",
    email: "user@skeenify.com",
    password: "user123",
    name: "Sarah Johnson",
    role: "user"
  },
  {
    id: "2",
    email: "admin@skeenify.com",
    password: "admin123",
    name: "Admin User",
    role: "admin"
  }
]

export interface AuthState {
  user: User | null
  isAuthenticated: boolean
}

// Simple authentication logic (client-side only for demo)
export const authenticateUser = (email: string, password: string): User | null => {
  const user = DUMMY_USERS.find(u => u.email === email && u.password === password)
  return user || null
}

export const registerUser = (email: string, password: string, name: string): User | null => {
  // Check if user already exists
  const existingUser = DUMMY_USERS.find(u => u.email === email)
  if (existingUser) {
    return null
  }

  // Create new user
  const newUser: User = {
    id: String(DUMMY_USERS.length + 1),
    email,
    password,
    name,
    role: "user"
  }

  DUMMY_USERS.push(newUser)
  return newUser
}

// Storage keys
const AUTH_STORAGE_KEY = "skeenify_auth"

export const saveAuthState = (user: User) => {
  if (typeof window !== "undefined") {
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user))
  }
}

export const getAuthState = (): User | null => {
  if (typeof window !== "undefined") {
    const stored = localStorage.getItem(AUTH_STORAGE_KEY)
    return stored ? JSON.parse(stored) : null
  }
  return null
}

export const clearAuthState = () => {
  if (typeof window !== "undefined") {
    localStorage.removeItem(AUTH_STORAGE_KEY)
  }
}
