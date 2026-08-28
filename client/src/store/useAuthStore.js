import { create } from 'zustand'
import * as authApi from '../api/auth'

export const useAuthStore = create((set) => ({
  user: null,
  token: localStorage.getItem('token'),
  isLoading: true,
  error: null,

  signIn: async (credentials) => {
    set({ error: null })
    const { data } = await authApi.login(credentials)
    localStorage.setItem('token', data.token)
    set({ user: data.user, token: data.token })
  },

  signUp: async (details) => {
    set({ error: null })
    const { data } = await authApi.register(details)
    localStorage.setItem('token', data.token)
    set({ user: data.user, token: data.token })
  },

  signOut: () => {
    localStorage.removeItem('token')
    set({ user: null, token: null })
  },

  loadSession: async () => {
    const token = localStorage.getItem('token')
    if (!token) return set({ isLoading: false })
    try {
      const { data } = await authApi.me()
      set({ user: data, token, isLoading: false })
    } catch {
      localStorage.removeItem('token')
      set({ user: null, token: null, isLoading: false })
    }
  },
}))
