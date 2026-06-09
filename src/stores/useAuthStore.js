import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import api from '../api/axios'
import router from '../router/index.js'

export const useAuthStore = defineStore('auth', () => {
  const user = ref(null)
  const token = ref(localStorage.getItem('token') || null)
  const loading = ref(false)
  const error = ref(null)

  const isLoggedIn = computed(() => !!token.value)

  async function register(data) {
    loading.value = true
    error.value = null
    try {
      const response = await api.post('/register', data)
      token.value = response.data.token
      user.value = response.data.user
      localStorage.setItem('token', token.value)
      router.push('/dashboard')
    } catch (e) {
      error.value = e.response?.data?.message || 'Registration failed'
    } finally {
      loading.value = false
    }
  }

  async function login(data) {
    loading.value = true
    error.value = null
    try {
      const response = await api.post('/login', data)
      token.value = response.data.token
      user.value = response.data.user
      localStorage.setItem('token', token.value)
      router.push('/dashboard')
    } catch (e) {
      error.value = e.response?.data?.message || 'Login failed'
    } finally {
      loading.value = false
    }
  }

  async function logout() {
    try {
      await api.post('/logout')
    } catch (e) {}
    token.value = null
    user.value = null
    localStorage.removeItem('token')
    router.push('/')
  }

  async function fetchUser() {
    if (!token.value) return
    try {
      const response = await api.get('/me')
      user.value = response.data
    } catch (e) {
      logout()
    }
  }

  return { user, token, loading, error, isLoggedIn, register, login, logout, fetchUser }
})