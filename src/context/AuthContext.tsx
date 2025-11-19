import React, { createContext, useContext, useState, useEffect } from 'react'
import Cookies from 'js-cookie'

type AuthContextValue = {
  isLoggedIn: boolean
  login: (email?: string) => void
  logout: () => void
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined)

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(() => !!Cookies.get('session'))

  useEffect(() => {
    setIsLoggedIn(!!Cookies.get('session'))
  }, [])

  const login = (email?: string) => {
    Cookies.set('session', '1')
    if (email) localStorage.setItem('user', JSON.stringify({ email }))
    setIsLoggedIn(true)
  }

  const logout = () => {
    Cookies.remove('session')
    localStorage.removeItem('user')
    setIsLoggedIn(false)
  }

  return (
    <AuthContext.Provider value={{ isLoggedIn, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider')
  return ctx
}
