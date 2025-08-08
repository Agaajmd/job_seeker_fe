'use client'

import React, { createContext, useContext, useState, useEffect } from 'react'
import { User, AuthContextType } from './types'
import { mockUsers } from './mock-data'

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Check for stored user session
    const storedUser = localStorage.getItem('user')
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser))
      } catch (error) {
        localStorage.removeItem('user')
      }
    }
    setIsLoading(false)
  }, [])

  const login = async (email: string, password: string, role: 'user' | 'hr' = 'user'): Promise<boolean> => {
    setIsLoading(true)
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    const foundUser = mockUsers.find(u => u.email === email && u.role === role)
    
    if (foundUser) {
      const userWithTimestamp = {
        ...foundUser,
        updatedAt: new Date().toISOString()
      }
      setUser(userWithTimestamp)
      localStorage.setItem('user', JSON.stringify(userWithTimestamp))
      setIsLoading(false)
      return true
    }
    
    setIsLoading(false)
    return false
  }

  const register = async (userData: Partial<User> & { password: string }): Promise<boolean> => {
    setIsLoading(true)
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    // Check if email already exists
    const existingUser = mockUsers.find(u => u.email === userData.email)
    if (existingUser) {
      setIsLoading(false)
      return false
    }
    
    const newUser: User = {
      id: Date.now().toString(),
      email: userData.email!,
      name: userData.name!,
      role: userData.role || 'user',
      avatar: userData.avatar,
      phone: userData.phone,
      location: userData.location,
      bio: userData.bio,
      skills: userData.skills || [],
      experience: userData.experience || [],
      education: userData.education || [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }
    
    mockUsers.push(newUser)
    setUser(newUser)
    localStorage.setItem('user', JSON.stringify(newUser))
    setIsLoading(false)
    return true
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
      
      // Update in mock data
      const userIndex = mockUsers.findIndex(u => u.id === user.id)
      if (userIndex !== -1) {
        mockUsers[userIndex] = updatedUser
      }
    }
  }

  return (
    <AuthContext.Provider value={{
      user,
      login,
      register,
      logout,
      updateProfile,
      isLoading
    }}>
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
