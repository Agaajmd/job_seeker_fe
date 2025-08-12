'use client'

import React, { createContext, useContext, useState, useEffect } from 'react'
import { User, AuthContextType } from './types'
import { registerUser } from './api/register' // pastikan path sesuai dengan struktur folder
import { loginUser } from './api/login'     // buat fungsi ini untuk call API login

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const storedUser = localStorage.getItem('user')
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser))
      } catch {
        localStorage.removeItem('user')
      }
    }
    setIsLoading(false)
  }, [])

  const login = async (
    email: string,
    password: string,
    role: 'user' | 'hr' = 'user'
  ): Promise<boolean> => {
    setIsLoading(true)
    try {
      const loggedInUser = await loginUser({ email, password, role })
      setUser(loggedInUser)
      localStorage.setItem('user', JSON.stringify(loggedInUser))
      return true
    } catch (err) {
      console.error('Login error:', err)
      return false
    } finally {
      setIsLoading(false)
    }
  }

  const register = async (
    userData: Partial<User> & { password: string }
  ): Promise<boolean> => {
    setIsLoading(true)
    try {
      await registerUser(userData) // panggil API backend
      return true
    } catch (err) {
      console.error('Register error:', err)
      return false
    } finally {
      setIsLoading(false)
    }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('user')
  }

  const updateProfile = (userData: Partial<User>) => {
    if (user) {
      const updatedUser = {
        ...user,
        ...userData,
        updatedAt: new Date().toISOString()
      }
      setUser(updatedUser)
      localStorage.setItem('user', JSON.stringify(updatedUser))
    }
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        register,
        logout,
        updateProfile,
        isLoading
      }}
    >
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
