"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"
import type { User } from "./types"

interface AuthContextType {
  user: User | null
  isLoading: boolean
  login: (email: string, password: string) => Promise<boolean>
  register: (email: string, password: string, name: string) => Promise<boolean>
  loginWithProvider: (provider: "vk" | "google") => Promise<boolean>
  logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

const STORAGE_KEY = "imt_auth_user"
const USERS_KEY = "imt_users"

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      setUser(JSON.parse(stored))
    }
    setIsLoading(false)
  }, [])

  const login = async (email: string, password: string): Promise<boolean> => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 500))

    const usersData = localStorage.getItem(USERS_KEY)
    const users = usersData ? JSON.parse(usersData) : []

    const existingUser = users.find(
      (u: { email: string; password: string }) => u.email === email && u.password === password,
    )

    if (existingUser) {
      const userData: User = {
        id: existingUser.id,
        email: existingUser.email,
        name: existingUser.name,
        provider: "email",
      }
      setUser(userData)
      localStorage.setItem(STORAGE_KEY, JSON.stringify(userData))
      return true
    }

    return false
  }

  const register = async (email: string, password: string, name: string): Promise<boolean> => {
    await new Promise((resolve) => setTimeout(resolve, 500))

    const usersData = localStorage.getItem(USERS_KEY)
    const users = usersData ? JSON.parse(usersData) : []

    if (users.some((u: { email: string }) => u.email === email)) {
      return false
    }

    const newUser = {
      id: Date.now().toString(),
      email,
      password,
      name,
    }

    users.push(newUser)
    localStorage.setItem(USERS_KEY, JSON.stringify(users))

    const userData: User = {
      id: newUser.id,
      email: newUser.email,
      name: newUser.name,
      provider: "email",
    }
    setUser(userData)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(userData))
    return true
  }

  const loginWithProvider = async (provider: "vk" | "google"): Promise<boolean> => {
    await new Promise((resolve) => setTimeout(resolve, 800))

    // Simulate OAuth login
    const userData: User = {
      id: Date.now().toString(),
      email: `user_${provider}@example.com`,
      name: `Пользователь ${provider.toUpperCase()}`,
      provider,
      avatar: `/placeholder.svg?height=40&width=40&query=${provider} user avatar`,
    }

    setUser(userData)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(userData))
    return true
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem(STORAGE_KEY)
  }

  return (
    <AuthContext.Provider value={{ user, isLoading, login, register, loginWithProvider, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
