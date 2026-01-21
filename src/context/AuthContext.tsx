import React, { createContext, useContext, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

type User = { email: string }

type AuthContextType = {
  user: User | null
  register: (email: string, password: string) => Promise<void>
  login: (email: string, password: string) => Promise<void>
  logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

const USERS_KEY = 'app_users'
const CURRENT_KEY = 'app_current'

function readUsers(): Array<{ email: string; password: string }> {
  try {
    const raw = localStorage.getItem(USERS_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

function writeUsers(users: Array<{ email: string; password: string }>) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users))
}

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    try {
      const raw = localStorage.getItem(CURRENT_KEY)
      return raw ? JSON.parse(raw) : null
    } catch {
      return null
    }
  })

  const navigate = useNavigate()

  useEffect(() => {
    if (user) localStorage.setItem(CURRENT_KEY, JSON.stringify(user))
    else localStorage.removeItem(CURRENT_KEY)
  }, [user])

  const register = async (email: string, password: string) => {
    const users = readUsers()
    if (users.find((u) => u.email === email)) throw new Error('User exists')
    users.push({ email, password })
    writeUsers(users)
    setUser({ email })
    navigate('/')
  }

  const login = async (email: string, password: string) => {
    const users = readUsers()
    const found = users.find((u) => u.email === email && u.password === password)
    if (!found) throw new Error('Invalid credentials')
    setUser({ email })
    navigate('/')
  }

  const logout = () => {
    setUser(null)
    navigate('/login')
  }

  return (
    <AuthContext.Provider value={{ user, register, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}

export default AuthContext
