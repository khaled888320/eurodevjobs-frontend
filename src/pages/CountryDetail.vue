<template>
  <div class="country-detail-page">

    <div v-if="loading" class="loading">
      <div class="spinner"></div>
    </div>

    <div v-else-if="country">

      <!-- HEADER -->
      <div class="page-header">
        <div class="container">
          <RouterLink to="/countries" class="back-link">← Back to Countries</RouterLink>
          <div class="country-hero">
            <div class="country-flag-big">{{ country.flag }}</div>
            <div>
              <h1>Developer Jobs in {{ country.name }}</h1>
              <div class="country-stats">
                <span>🗣️ {{ country.language }}</span>
                <span>💰 {{ country.currency }}</span>
                <span v-if="country.avg_salary_min">
                  📊 {{ formatSalary(country.avg_salary_min) }}–{{ formatSalary(country.avg_salary_max) }} {{ country.currency }}/yr avg
                </span>
                <span :class="country.visa_required ? 'visa-required' : 'visa-free'">
                  {{ country.visa_required ? '⚠️ Visa Required' : '✅ EU Citizens Free' }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="container">

        <!-- WORK PERMIT INFO -->
        <div class="info-banner" v-if="country.work_permit_info">
          <span>ℹ️</span>
          <p>{{ country.work_permit_info }}</p>
        </div>

        <!-- JOBS -->
        <div class="jobs-section">
          <h2>{{ country.jobs?.length || 0 }} Jobs in {{ country.name }}</h2>

          <div v-if="country.jobs?.length === 0" class="empty-state">
            <p>😕 No jobs available in {{ country.name }} yet.</p>
            <RouterLink to="/jobs" class="btn btn-primary">Browse All Jobs</RouterLink>
          </div>

          <div v-else class="jobs-grid">
            <JobCard
              v-for="job in country.jobs"
              :key="job.id"
              :job="{ ...job, country: country }"
            />
          </div>
        </div>

      </div>
    </div>

  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import api from '../api/axios'
import JobCard from '../components/jobs/JobCard.vue'

const route = useRoute()
const loading = ref(false)
const country = ref(null)

onMounted(async () => {
  loading.value = true
  try {
    const response = await api.get(`/countries/${route.params.code}`)
    country.value = response.data
  } catch (e) {
    console.error(e)
  } finally {
    loading.value = false
  }
})

function formatSalary(amount) {
  if (!amount) return ''
  return new Intl.NumberFormat('en-EU').format(amount)
}
</script>

<style scoped>
.page-header {
  background: linear-gradient(135deg, #6366f1, #8b5cf6);
  padding: 48px 0;
  color: white;
  margin-bottom: 40px;
}

.back-link {
  color: rgba(255,255,255,0.7);
  text-decoration: none;
  font-size: 14px;
  display: block;
  margin-bottom: 24px;
  transition: color 0.2s;
}

.back-link:hover { color: white; }

.country-hero {
  display: flex;
  align-items: center;
  gap: 24px;
}

.country-flag-big { font-size: 4rem; }

.country-hero h1 {
  font-size: 2rem;
  font-weight: 800;
  margin-bottom: 12px;
}

.country-stats {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  font-size: 14px;
  opacity: 0.9;
}

.visa-free {
  background: rgba(16,185,129,0.2);
  padding: 2px 10px;
  border-radius: 20px;
  color: #6ee7b7;
}

.visa-required {
  background: rgba(245,158,11,0.2);
  padding: 2px 10px;
  border-radius: 20px;
  color: #fcd34d;
}

.info-banner {
  background: #eff6ff;
  border: 1px solid #bfdbfe;
  border-radius: var(--radius);
  padding: 16px 20px;
  display: flex;
  gap: 12px;
  align-items: flex-start;
  margin-bottom: 32px;
  font-size: 14px;
  color: #1e40af;
}

.jobs-section { padding-bottom: 60px; }

.jobs-section h2 {
  font-size: 1.3rem;
  font-weight: 700;
  margin-bottom: 24px;
}

.jobs-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
}

.empty-state {
  text-align: center;
  padding: 60px;
  color: var(--text-muted);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  background: white;
  border-radius: var(--radius-lg);
  border: 1px solid var(--border);
}

@media (max-width: 768px) {
  .country-hero { flex-direction: column; text-align: center; }
  .country-stats { justify-content: center; }
  .jobs-grid { grid-template-columns: 1fr; }
}
</style>