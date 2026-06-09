<template>
  <div class="dashboard-page">

    <div class="page-header">
      <div class="container">
        <h1>👋 Welcome back, {{ auth.user?.name }}!</h1>
        <p>Track your job applications and interview preparation</p>
      </div>
    </div>

    <div class="container">

      <!-- STATS -->
      <div class="dashboard-stats">
        <div class="stat-card">
          <div class="stat-icon">🔖</div>
          <div class="stat-num">{{ stats.saved || 0 }}</div>
          <div class="stat-label">Saved Jobs</div>
        </div>
        <div class="stat-card">
          <div class="stat-icon">📤</div>
          <div class="stat-num">{{ stats.applied || 0 }}</div>
          <div class="stat-label">Applied</div>
        </div>
        <div class="stat-card">
          <div class="stat-icon">🎯</div>
          <div class="stat-num">{{ stats.interview || 0 }}</div>
          <div class="stat-label">Interviews</div>
        </div>
        <div class="stat-card">
          <div class="stat-icon">🎉</div>
          <div class="stat-num">{{ stats.offer || 0 }}</div>
          <div class="stat-label">Offers</div>
        </div>
      </div>

      <!-- QUICK LINKS -->
      <div class="quick-links">
        <h2>Quick Actions</h2>
        <div class="links-grid">
          <RouterLink to="/jobs" class="quick-link">
            <span class="ql-icon">🔍</span>
            <span class="ql-text">Browse Jobs</span>
          </RouterLink>
          <RouterLink to="/countries" class="quick-link">
            <span class="ql-icon">🌍</span>
            <span class="ql-text">Explore Countries</span>
          </RouterLink>
          <RouterLink to="/interview" class="quick-link">
            <span class="ql-icon">🎯</span>
            <span class="ql-text">Interview Prep</span>
          </RouterLink>
        </div>
      </div>

      <!-- SAVED JOBS -->
      <div class="saved-jobs">
        <h2>Saved Jobs</h2>
        <div v-if="savedJobs.length === 0" class="empty-state">
          <p>No saved jobs yet.</p>
          <RouterLink to="/jobs" class="btn btn-primary">Browse Jobs →</RouterLink>
        </div>
        <div v-else class="saved-jobs-list">
          <div v-for="saved in savedJobs" :key="saved.id" class="saved-job-item">
            <div class="saved-job-info">
              <RouterLink :to="`/jobs/${saved.job?.id}`" class="saved-job-title">
                {{ saved.job?.title }}
              </RouterLink>
              <div class="saved-job-meta">
                {{ saved.job?.company }} · {{ saved.job?.country?.flag }} {{ saved.job?.city }}
              </div>
            </div>
            <select v-model="saved.status" class="status-select" @change="updateStatus(saved)">
              <option value="saved">🔖 Saved</option>
              <option value="applied">📤 Applied</option>
              <option value="interview">🎯 Interview</option>
              <option value="offer">🎉 Offer</option>
              <option value="rejected">❌ Rejected</option>
            </select>
          </div>
        </div>
      </div>

    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useAuthStore } from '../stores/useAuthStore'
import api from '../api/axios'

const auth = useAuthStore()
const stats = ref({})
const savedJobs = ref([])

onMounted(async () => {
  try {
    const response = await api.get('/dashboard')
    stats.value = response.data.stats
    savedJobs.value = response.data.saved_jobs
  } catch (e) {
    console.error(e)
  }
})

async function updateStatus(saved) {
  try {
    await api.patch(`/saved-jobs/${saved.id}`, { status: saved.status })
  } catch (e) {
    console.error(e)
  }
}
</script>

<style scoped>
.page-header {
  background: linear-gradient(135deg, #6366f1, #8b5cf6);
  padding: 48px 0;
  color: white;
  margin-bottom: 40px;
}

.page-header h1 { font-size: 2rem; font-weight: 800; margin-bottom: 8px; }
.page-header p { opacity: 0.85; }

.dashboard-stats {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  margin-bottom: 40px;
}

.stat-card {
  background: white;
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  padding: 24px;
  text-align: center;
  transition: all 0.2s;
}

.stat-card:hover {
  border-color: var(--primary);
  transform: translateY(-2px);
}

.stat-icon { font-size: 2rem; margin-bottom: 8px; }
.stat-num { font-size: 2rem; font-weight: 800; color: var(--primary); }
.stat-label { font-size: 13px; color: var(--text-muted); margin-top: 4px; }

.quick-links { margin-bottom: 40px; }
.quick-links h2 { font-size: 1.2rem; font-weight: 700; margin-bottom: 16px; }

.links-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}

.quick-link {
  background: white;
  border: 1.5px solid var(--border);
  border-radius: var(--radius);
  padding: 20px;
  display: flex;
  align-items: center;
  gap: 12px;
  text-decoration: none;
  transition: all 0.2s;
}

.quick-link:hover {
  border-color: var(--primary);
  transform: translateY(-2px);
}

.ql-icon { font-size: 1.5rem; }
.ql-text { font-size: 14px; font-weight: 600; color: var(--text); }

.saved-jobs h2 { font-size: 1.2rem; font-weight: 700; margin-bottom: 16px; }

.empty-state {
  text-align: center;
  padding: 48px;
  color: var(--text-muted);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  background: white;
  border-radius: var(--radius-lg);
  border: 1px solid var(--border);
}

.saved-jobs-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding-bottom: 60px;
}

.saved-job-item {
  background: white;
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 16px 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.saved-job-title {
  font-size: 15px;
  font-weight: 600;
  color: var(--text);
  text-decoration: none;
  display: block;
  margin-bottom: 4px;
}

.saved-job-title:hover { color: var(--primary); }

.saved-job-meta { font-size: 13px; color: var(--text-muted); }

.status-select {
  padding: 8px 12px;
  border: 1.5px solid var(--border);
  border-radius: 8px;
  font-size: 13px;
  font-family: 'Plus Jakarta Sans', sans-serif;
  cursor: pointer;
  background: white;
}

@media (max-width: 768px) {
  .dashboard-stats { grid-template-columns: repeat(2, 1fr); }
  .links-grid { grid-template-columns: 1fr; }
}
</style>