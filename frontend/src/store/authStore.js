import { create } from 'zustand'

// Initialize synchronously from localStorage so ProtectedRoute
// never sees a false isAuthenticated on first render
const loadInitialState = () => {
  try {
    const storedUser = localStorage.getItem('auth-user')
    const storedToken = localStorage.getItem('auth_token')
    if (storedUser && storedToken) {
      return {
        user: JSON.parse(storedUser),
        token: storedToken,
        isAuthenticated: true,
        initialized: true,
      }
    }
  } catch {
    localStorage.removeItem('auth-user')
    localStorage.removeItem('auth_token')
  }
  return { user: null, token: null, isAuthenticated: false, initialized: true }
}

export const useAuthStore = create((set) => ({
  ...loadInitialState(),

  setUser: (user, token = null) => {
    set({ user, token, isAuthenticated: !!user })
    if (user) {
      localStorage.setItem('auth-user', JSON.stringify(user))
    } else {
      localStorage.removeItem('auth-user')
    }
    if (token) {
      localStorage.setItem('auth_token', token)
    } else {
      localStorage.removeItem('auth_token')
    }
  },

  logout: () => {
    set({ user: null, token: null, isAuthenticated: false })
    localStorage.removeItem('auth-user')
    localStorage.removeItem('auth_token')
  },

  updateUser: (userData) => set((state) => {
    const updatedUser = { ...state.user, ...userData }
    localStorage.setItem('auth-user', JSON.stringify(updatedUser))
    return { user: updatedUser }
  }),

  // Keep init() for backwards compat but it's now a no-op
  init: () => {},
}))
