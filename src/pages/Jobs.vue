<template>
  <div class="jobs-page">

    <!-- PAGE HEADER -->
    <div class="page-header">
      <div class="container">
        <h1>Developer Jobs in Europe</h1>
        <p>Find your next opportunity across {{ store.countries.length }} countries</p>
      </div>
    </div>

    <div class="container">
      <div class="jobs-layout">

        <!-- SIDEBAR FILTERS -->
        <aside class="filters-sidebar">
          <div class="filters-header">
            <h3>Filters</h3>
            <button @click="store.resetFilters()" class="clear-btn">Clear all</button>
          </div>

          <!-- SEARCH -->
          <div class="filter-group">
            <label class="form-label">Search</label>
            <input
              v-model="store.filters.search"
              type="text"
              placeholder="Job title, company..."
              class="form-input"
              @input="debouncedSearch"
            />
          </div>

          <!-- COUNTRY -->
          <div class="filter-group">
            <label class="form-label">Country</label>
            <select v-model="store.filters.country" class="form-select" @change="store.fetchJobs()">
              <option value="">All Countries</option>
              <option v-for="c in store.countries" :key="c.id" :value="c.code">
                {{ c.flag }} {{ c.name }}
              </option>
            </select>
          </div>

          <!-- CATEGORY -->
          <div class="filter-group">
            <label class="form-label">Category</label>
            <select v-model="store.filters.category" class="form-select" @change="store.fetchJobs()">
              <option value="">All Categories</option>
              <option v-for="c in store.categories" :key="c.id" :value="c.slug">
                {{ c.icon }} {{ c.name }}
              </option>
            </select>
          </div>

          <!-- EXPERIENCE -->
          <div class="filter-group">
            <label class="form-label">Experience</label>
            <select v-model="store.filters.experience" class="form-select" @change="store.fetchJobs()">
              <option value="">All Levels</option>
              <option value="junior">Junior</option>
              <option value="mid">Mid</option>
              <option value="senior">Senior</option>
              <option value="lead">Lead</option>
            </select>
          </div>

          <!-- TYPE -->
          <div class="filter-group">
            <label class="form-label">Job Type</label>
            <select v-model="store.filters.type" class="form-select" @change="store.fetchJobs()">
              <option value="">All Types</option>
              <option value="full-time">Full Time</option>
              <option value="part-time">Part Time</option>
              <option value="contract">Contract</option>
              <option value="remote">Remote</option>
            </select>
          </div>
        </aside>

        <!-- JOBS LIST -->
        <div class="jobs-content">

          <div class="jobs-count">
            <span>{{ store.pagination.total || 0 }} jobs found</span>
          </div>

          <div v-if="store.loading" class="loading">
            <div class="spinner"></div>
          </div>

          <div v-else-if="store.jobs.length === 0" class="no-results">
            <p>😕 No jobs found. Try different filters.</p>
            <button @click="store.resetFilters()" class="btn btn-primary">Reset Filters</button>
          </div>

          <div v-else class="jobs-list">
            <JobCard v-for="job in store.jobs" :key="job.id" :job="job" />
          </div>

          <!-- PAGINATION -->
          <div v-if="store.pagination.last_page > 1" class="pagination">
            <button
              v-for="page in store.pagination.last_page"
              :key="page"
              @click="goToPage(page)"
              class="page-btn"
              :class="{ active: page === store.pagination.current_page }"
            >
              {{ page }}
            </button>
          </div>

        </div>
      </div>
    </div>

  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import { useJobStore } from '../stores/useJobStore'
import JobCard from '../components/jobs/JobCard.vue'

const store = useJobStore()
const route = useRoute()
let searchTimer = null

onMounted(async () => {
  // Apply URL filters
  if (route.query.search) store.filters.search = route.query.search
  if (route.query.country) store.filters.country = route.query.country
  if (route.query.experience) store.filters.experience = route.query.experience
  if (route.query.type) store.filters.type = route.query.type

  await Promise.all([
    store.fetchJobs(),
    store.fetchCountries(),
    store.fetchCategories(),
  ])
})

function debouncedSearch() {
  clearTimeout(searchTimer)
  searchTimer = setTimeout(() => {
    store.fetchJobs()
  }, 500)
}

async function goToPage(page) {
  const params = Object.fromEntries(
    Object.entries(store.filters).filter(([_, v]) => v !== '')
  )
  params.page = page
  const response = await import('../api/axios').then(m =>
    m.default.get('/jobs', { params })
  )
  store.jobs = response.data.data
  store.pagination = response.data
  window.scrollTo({ top: 0, behavior: 'smooth' })
}
</script>

<style scoped>
.page-header {
  background: linear-gradient(135deg, #6366f1, #8b5cf6);
  padding: 48px 0;
  color: white;
  margin-bottom: 40px;
}

.page-header h1 {
  font-size: 2rem;
  font-weight: 800;
  margin-bottom: 8px;
}

.page-header p {
  opacity: 0.85;
  font-size: 16px;
}

.jobs-layout {
  display: grid;
  grid-template-columns: 280px 1fr;
  gap: 32px;
  padding-bottom: 60px;
}

.filters-sidebar {
  background: white;
  border-radius: var(--radius-lg);
  padding: 24px;
  border: 1px solid var(--border);
  height: fit-content;
  position: sticky;
  top: 88px;
}

.filters-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.filters-header h3 {
  font-size: 16px;
  font-weight: 700;
}

.clear-btn {
  font-size: 12px;
  color: var(--primary);
  background: none;
  border: none;
  cursor: pointer;
  font-weight: 600;
}

.filter-group {
  margin-bottom: 20px;
}

.jobs-count {
  font-size: 14px;
  color: var(--text-muted);
  margin-bottom: 20px;
  font-weight: 500;
}

.jobs-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.no-results {
  text-align: center;
  padding: 60px;
  color: var(--text-muted);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
}

.pagination {
  display: flex;
  gap: 8px;
  justify-content: center;
  margin-top: 32px;
}

.page-btn {
  width: 40px;
  height: 40px;
  border-radius: 8px;
  border: 1.5px solid var(--border);
  background: white;
  cursor: pointer;
  font-weight: 600;
  transition: all 0.2s;
}

.page-btn.active {
  background: var(--primary);
  color: white;
  border-color: var(--primary);
}

.page-btn:hover:not(.active) {
  border-color: var(--primary);
  color: var(--primary);
}

@media (max-width: 768px) {
  .jobs-layout {
    grid-template-columns: 1fr;
  }
  .filters-sidebar {
    position: static;
  }
}
</style>