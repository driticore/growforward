import { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Initialize default admin user if no users exist
    const users = JSON.parse(localStorage.getItem('growForward_users') || '[]')
    if (users.length === 0) {
      const adminUser = {
        id: 'admin-1',
        email: 'admin@growforward.co.za',
        password: 'admin123',
        name: 'Admin',
        role: 'admin',
        createdAt: new Date().toISOString()
      }
      localStorage.setItem('growForward_users', JSON.stringify([adminUser]))
    }

    // Check for stored user session
    const storedUser = localStorage.getItem('growForward_user')
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser))
      } catch (e) {
        localStorage.removeItem('growForward_user')
      }
    }
    setLoading(false)
  }, [])

  const login = async (email, password) => {
    // Simple authentication - in production, use proper backend
    const users = JSON.parse(localStorage.getItem('growForward_users') || '[]')
    const foundUser = users.find(u => u.email === email && u.password === password)
    
    if (foundUser) {
      const userData = { ...foundUser }
      delete userData.password
      setUser(userData)
      localStorage.setItem('growForward_user', JSON.stringify(userData))
      return { success: true }
    }
    return { success: false, error: 'Invalid email or password' }
  }

  const signup = async (email, password, name) => {
    const users = JSON.parse(localStorage.getItem('growForward_users') || '[]')
    
    if (users.find(u => u.email === email)) {
      return { success: false, error: 'Email already exists' }
    }

    const newUser = {
      id: Date.now().toString(),
      email,
      name,
      role: 'user',
      createdAt: new Date().toISOString()
    }

    users.push({ ...newUser, password })
    localStorage.setItem('growForward_users', JSON.stringify(users))
    
    setUser(newUser)
    localStorage.setItem('growForward_user', JSON.stringify(newUser))
    return { success: true }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('growForward_user')
  }

  const loginWithGoogle = async () => {
    // In production, integrate with Google OAuth
    // For now, create a demo Google user
    try {
      // Simulate Google OAuth flow
      const googleUser = {
        id: `google_${Date.now()}`,
        email: `user${Date.now()}@gmail.com`,
        name: 'Google User',
        role: 'user',
        provider: 'google',
        createdAt: new Date().toISOString()
      }
      
      const users = JSON.parse(localStorage.getItem('growForward_users') || '[]')
      const existingUser = users.find(u => u.email === googleUser.email)
      
      if (!existingUser) {
        users.push(googleUser)
        localStorage.setItem('growForward_users', JSON.stringify(users))
      }
      
      setUser(googleUser)
      localStorage.setItem('growForward_user', JSON.stringify(googleUser))
      return { success: true }
    } catch (error) {
      return { success: false, error: 'Google sign-in failed' }
    }
  }

  const loginWithApple = async () => {
    // In production, integrate with Apple Sign In
    // For now, create a demo Apple user
    try {
      const appleUser = {
        id: `apple_${Date.now()}`,
        email: `user${Date.now()}@icloud.com`,
        name: 'Apple User',
        role: 'user',
        provider: 'apple',
        createdAt: new Date().toISOString()
      }
      
      const users = JSON.parse(localStorage.getItem('growForward_users') || '[]')
      const existingUser = users.find(u => u.email === appleUser.email)
      
      if (!existingUser) {
        users.push(appleUser)
        localStorage.setItem('growForward_users', JSON.stringify(users))
      }
      
      setUser(appleUser)
      localStorage.setItem('growForward_user', JSON.stringify(appleUser))
      return { success: true }
    } catch (error) {
      return { success: false, error: 'Apple sign-in failed' }
    }
  }

  const isAdmin = () => {
    return user?.role === 'admin'
  }

  return (
    <AuthContext.Provider value={{ user, login, signup, logout, isAdmin, loginWithGoogle, loginWithApple, loading }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}

