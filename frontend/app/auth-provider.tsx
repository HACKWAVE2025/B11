"use client"

import { createContext, useContext, useState, useEffect, ReactNode } from "react"
import { useRouter, usePathname } from "next/navigation"

interface AuthContextType {
  userEmail: string | null
  isAuthenticated: boolean
  logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [userEmail, setUserEmail] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const router = useRouter()
  const pathname = usePathname()

  useEffect(() => {
    // Check if user is logged in
    const email = localStorage.getItem('userEmail')
    setUserEmail(email)

    // If on login page and already authenticated, redirect to home
    if (email && (pathname === '/login' || pathname === '/my-diary/login')) {
      router.push('/')
      setIsLoading(false)
      return
    }

    // If not on login page and not authenticated, redirect to login
    if (!email && pathname !== '/login' && pathname !== '/my-diary/login') {
      router.push('/login')
    }
    
    setIsLoading(false)
  }, [pathname, router])

  const logout = () => {
    localStorage.removeItem('userEmail')
    setUserEmail(null)
    router.push('/login')
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    )
  }

  // Don't show children if not authenticated (except on login page)
  if (!userEmail && pathname !== '/login' && pathname !== '/my-diary/login') {
    return null
  }

  return (
    <AuthContext.Provider value={{ userEmail, isAuthenticated: !!userEmail, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

