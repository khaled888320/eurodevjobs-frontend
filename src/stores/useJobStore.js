import { defineStore } from 'pinia'
import { ref } from 'vue'
import api from '../api/axios'

export const useJobStore = defineStore('jobs', () => {
  const jobs = ref([])
  const featuredJobs = ref([])
  const currentJob = ref(null)
  const countries = ref([])
  const categories = ref([])
  const stats = ref({})
  const loading = ref(false)
  const error = ref(null)
  const pagination = ref({})

  const filters = ref({
    search: '',
    country: '',
    category: '',
    experience: '',
    type: '',
  })

  async function fetchJobs() {
    loading.value = true
    error.value = null
    try {
      const params = Object.fromEntries(
        Object.entries(filters.value).filter(([_, v]) => v !== '')
      )
      const response = await api.get('/jobs', { params })
      jobs.value = response.data.data
      pagination.value = response.data
    } catch (e) {
      error.value = 'Failed to fetch jobs'
    } finally {
      loading.value = false
    }
  }

  async function fetchFeaturedJobs() {
    try {
      const response = await api.get('/jobs/featured')
      featuredJobs.value = response.data
    } catch (e) {
      console.error(e)
    }
  }

  async function fetchJob(id) {
    loading.value = true
    try {
      const response = await api.get(`/jobs/${id}`)
      currentJob.value = response.data
    } catch (e) {
      error.value = 'Job not found'
    } finally {
      loading.value = false
    }
  }

  async function fetchCountries() {
    try {
      const response = await api.get('/countries')
      countries.value = response.data
    } catch (e) {
      console.error(e)
    }
  }

  async function fetchCategories() {
    try {
      const response = await api.get('/categories')
      categories.value = response.data
    } catch (e) {
      console.error(e)
    }
  }

  async function fetchStats() {
    try {
      const response = await api.get('/stats')
      stats.value = response.data
    } catch (e) {
      console.error(e)
    }
  }

  function setFilter(key, value) {
    filters.value[key] = value
    fetchJobs()
  }

  function resetFilters() {
    filters.value = {
      search: '',
      country: '',
      category: '',
      experience: '',
      type: '',
    }
    fetchJobs()
  }

  return {
    jobs, featuredJobs, currentJob, countries, categories,
    stats, loading, error, pagination, filters,
    fetchJobs, fetchFeaturedJobs, fetchJob,
    fetchCountries, fetchCategories, fetchStats,
    setFilter, resetFilters
  }
})