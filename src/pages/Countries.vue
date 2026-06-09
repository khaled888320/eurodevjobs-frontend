<template>
  <div class="countries-page">

    <!-- HEADER -->
    <div class="page-header">
      <div class="container">
        <h1>🌍 Find Jobs by Country</h1>
        <p>Explore developer opportunities across {{ store.countries.length }} European countries</p>
      </div>
    </div>

    <div class="container">

      <div v-if="store.loading" class="loading">
        <div class="spinner"></div>
      </div>

      <div v-else class="countries-grid">
        <RouterLink
          v-for="country in store.countries"
          :key="country.id"
          :to="`/countries/${country.code}`"
          class="country-card"
        >
          <div class="country-flag">{{ country.flag }}</div>
          <div class="country-info">
            <h3>{{ country.name }}</h3>
            <div class="country-meta">
              <span>🗣️ {{ country.language }}</span>
              <span>💰 {{ country.currency }}</span>
            </div>
            <div v-if="country.avg_salary_min" class="country-salary">
              Avg: {{ formatSalary(country.avg_salary_min) }}–{{ formatSalary(country.avg_salary_max) }} {{ country.currency }}/yr
            </div>
          </div>
          <div class="country-right">
            <div class="jobs-count">{{ country.jobs_count || 0 }}</div>
            <div class="jobs-label">jobs</div>
            <div class="visa-badge" :class="country.visa_required ? 'visa-required' : 'visa-free'">
              {{ country.visa_required ? '⚠️ Visa' : '✅ EU Free' }}
            </div>
          </div>
        </RouterLink>
      </div>

    </div>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useJobStore } from '../stores/useJobStore'

const store = useJobStore()

onMounted(async () => {
  await store.fetchCountries()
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

.page-header h1 { font-size: 2rem; font-weight: 800; margin-bottom: 8px; }
.page-header p { opacity: 0.85; font-size: 16px; }

.countries-grid {
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding-bottom: 60px;
}

.country-card {
  background: white;
  border: 1.5px solid var(--border);
  border-radius: var(--radius-lg);
  padding: 24px;
  display: flex;
  align-items: center;
  gap: 24px;
  text-decoration: none;
  transition: all 0.2s;
}

.country-card:hover {
  border-color: var(--primary);
  transform: translateX(4px);
  box-shadow: 0 8px 24px rgba(99,102,241,0.1);
}

.country-flag { font-size: 3rem; flex-shrink: 0; }

.country-info { flex: 1; }

.country-info h3 {
  font-size: 18px;
  font-weight: 700;
  color: var(--text);
  margin-bottom: 6px;
}

.country-meta {
  display: flex;
  gap: 16px;
  font-size: 13px;
  color: var(--text-muted);
  margin-bottom: 4px;
}

.country-salary {
  font-size: 13px;
  color: var(--primary);
  font-weight: 500;
}

.country-right {
  text-align: center;
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
}

.jobs-count {
  font-size: 2rem;
  font-weight: 800;
  color: var(--primary);
  line-height: 1;
}

.jobs-label {
  font-size: 12px;
  color: var(--text-muted);
}

.visa-badge {
  font-size: 11px;
  padding: 3px 10px;
  border-radius: 20px;
  font-weight: 600;
}

.visa-free { background: #d1fae5; color: #059669; }
.visa-required { background: #fef3c7; color: #d97706; }

@media (max-width: 768px) {
  .country-card { flex-wrap: wrap; }
}
</style>