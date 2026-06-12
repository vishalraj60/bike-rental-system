import { createContext, useContext, useState, useEffect } from 'react'

// Create the Auth context
const AuthContext = createContext(null)

/**
 * AuthProvider — wraps the app and provides authentication state.
 *
 * Stored in localStorage so the user stays logged in on refresh.
 *
 * Provides:
 *  - user       : the currently logged-in user object (or null)
 *  - login()    : logs a user in (accepts { name, email, password })
 *  - logout()   : clears the user session
 *  - register() : creates a new mock user account
 */
export function AuthProvider({ children }) {
  // Read saved user from localStorage on first load
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('bikerent_user')
    return saved ? JSON.parse(saved) : null
  })

  // Persist user to localStorage whenever it changes
  useEffect(() => {
    if (user) {
      localStorage.setItem('bikerent_user', JSON.stringify(user))
    } else {
      localStorage.removeItem('bikerent_user')
    }
  }, [user])

  /**
   * login — Checks credentials against localStorage-stored users.
   * Returns { success, message }.
   */
  const login = (email, password) => {
    const users = JSON.parse(localStorage.getItem('bikerent_users') || '[]')
    const found = users.find(
      (u) => u.email === email && u.password === password
    )
    if (found) {
      const { password: _pw, ...safeUser } = found // don't store password in active session
      setUser(safeUser)
      return { success: true, message: 'Logged in successfully!' }
    }
    return { success: false, message: 'Invalid email or password.' }
  }

  /**
   * register — Saves a new user to the "users" list in localStorage.
   * Returns { success, message }.
   */
  const register = (name, email, password) => {
    const users = JSON.parse(localStorage.getItem('bikerent_users') || '[]')
    const exists = users.find((u) => u.email === email)
    if (exists) {
      return { success: false, message: 'Email already registered.' }
    }
    const newUser = { id: Date.now(), name, email, password }
    users.push(newUser)
    localStorage.setItem('bikerent_users', JSON.stringify(users))
    // Auto-login after registration
    const { password: _pw, ...safeUser } = newUser
    setUser(safeUser)
    return { success: true, message: 'Account created successfully!' }
  }

  /** logout — clears the active user session */
  const logout = () => setUser(null)

  return (
    <AuthContext.Provider value={{ user, login, logout, register }}>
      {children}
    </AuthContext.Provider>
  )
}

/**
 * useAuth — custom hook to consume AuthContext.
 * Usage: const { user, login, logout } = useAuth()
 */
export function useAuth() {
  return useContext(AuthContext)
}
