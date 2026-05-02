import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from 'react'

const AuthContext = createContext(null)

const TOKEN_KEY = 'ewya_token'
const USER_KEY = 'ewya_user'

function loadStoredUser() {
  try {
    const raw = localStorage.getItem(USER_KEY)
    if (!raw) return null
    return JSON.parse(raw)
  } catch {
    return null
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => loadStoredUser())
  const [token, setToken] = useState(
    () => (typeof window !== 'undefined' ? localStorage.getItem(TOKEN_KEY) : null),
  )

  const login = useCallback((email, password, role) => {
    const fakeJwt = `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.${btoa(
      JSON.stringify({ sub: email, role, iat: Date.now() }),
    )}.signature`
    const nextUser = {
      id: crypto.randomUUID?.() ?? String(Date.now()),
      email,
      role,
      name:
        role === 'admin'
          ? 'Dr. Admin'
          : role === 'receptionist'
            ? 'Priya Sharma'
            : 'Client User',
    }
    localStorage.setItem(TOKEN_KEY, fakeJwt)
    localStorage.setItem(USER_KEY, JSON.stringify(nextUser))
    setToken(fakeJwt)
    setUser(nextUser)
    return nextUser
  }, [])

  const logout = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY)
    localStorage.removeItem(USER_KEY)
    setToken(null)
    setUser(null)
  }, [])

  const value = useMemo(
    () => ({
      user,
      token,
      isAuthenticated: Boolean(user && token),
      login,
      logout,
    }),
    [user, token, login, logout],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
