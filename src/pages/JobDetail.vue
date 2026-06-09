<template>
  <div class="job-detail-page">

    <div v-if="store.loading" class="loading">
      <div class="spinner"></div>
    </div>

    <div v-else-if="store.currentJob" class="container">

      <!-- BACK -->
      <div class="back-btn">
        <RouterLink to="/jobs" class="btn btn-ghost">← Back to Jobs</RouterLink>
      </div>

      <div class="job-detail-layout">

        <!-- MAIN CONTENT -->
        <div class="job-main">

          <!-- HEADER -->
          <div class="card job-header">
            <div class="job-header-top">
              <div class="company-logo">
                {{ store.currentJob.company.charAt(0) }}
              </div>
              <div class="job-header-info">
                <h1>{{ store.currentJob.title }}</h1>
                <div class="job-header-meta">
                  <span>🏢 {{ store.currentJob.company }}</span>
                  <span>📍 {{ store.currentJob.country?.flag }} {{ store.currentJob.city }}, {{ store.currentJob.country?.name }}</span>
                  <span>📅 {{ formatDate(store.currentJob.created_at) }}</span>
                </div>
              </div>
            </div>

            <div class="job-header-tags">
              <span class="badge badge-primary">{{ store.currentJob.category?.name }}</span>
              <span class="badge badge-gray">{{ store.currentJob.type }}</span>
              <span class="badge badge-success">{{ store.currentJob.experience }}</span>
              <span v-if="store.currentJob.salary_min" class="badge badge-warning">
                💰 {{ formatSalary(store.currentJob.salary_min) }}–{{ formatSalary(store.currentJob.salary_max) }} {{ store.currentJob.currency }}
              </span>
            </div>

            <a :href="store.currentJob.apply_url" target="_blank" class="btn btn-primary apply-btn">
              Apply Now →
            </a>
          </div>

          <!-- DESCRIPTION -->
          <div class="card">
            <h2>Job Description</h2>
            <div class="job-description" v-html="store.currentJob.description"></div>
          </div>

        </div>

        <!-- SIDEBAR -->
        <div class="job-sidebar">

          <!-- TECH STACK -->
          <div class="card" v-if="store.currentJob.tech_stack?.length">
            <h3>Tech Stack</h3>
            <div class="tech-tags">
              <span
                v-for="tech in store.currentJob.tech_stack"
                :key="tech"
                class="tech-tag"
              >{{ tech }}</span>
            </div>
          </div>

          <!-- COUNTRY INFO -->
          <div class="card country-info" v-if="store.currentJob.country">
            <h3>{{ store.currentJob.country.flag }} {{ store.currentJob.country.name }}</h3>
            <div class="country-detail">
              <div class="c-item">
                <span class="c-label">Language</span>
                <span>{{ store.currentJob.country.language }}</span>
              </div>
              <div class="c-item">
                <span class="c-label">Currency</span>
                <span>{{ store.currentJob.country.currency }}</span>
              </div>
              <div class="c-item" v-if="store.currentJob.country.avg_salary_min">
                <span class="c-label">Avg Salary</span>
                <span>{{ formatSalary(store.currentJob.country.avg_salary_min) }}–{{ formatSalary(store.currentJob.country.avg_salary_max) }} {{ store.currentJob.country.currency }}/yr</span>
              </div>
              <div class="c-item">
                <span class="c-label">Visa Required</span>
                <span>{{ store.currentJob.country.visa_required ? '⚠️ Yes' : '✅ No (EU)' }}</span>
              </div>
            </div>
            <p class="work-permit">{{ store.currentJob.country.work_permit_info }}</p>
          </div>

         <!-- APPLY -->
<div class="card apply-card">
  <h3>Ready to Apply?</h3>
  <p>Click the button below to apply directly on the company's website.</p>
  <a :href="store.currentJob.apply_url" target="_blank" class="btn btn-primary" style="width: 100%; justify-content: center; margin-bottom: 12px;">
    Apply Now →
  </a>

  <!-- PREPARE FOR INTERVIEW -->
  <RouterLink
    :to="`/interview/${store.currentJob.category?.slug}`"
    class="btn btn-outline"
    style="width: 100%; justify-content: center;"
  >
    🎯 Prepare for Interview
  </RouterLink>
</div>

        </div>

      </div>

    </div>

    <div v-else class="container">
      <div class="not-found">
        <h2>Job not found</h2>
        <RouterLink to="/jobs" class="btn btn-primary">Back to Jobs</RouterLink>
      </div>
    </div>

  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useJobStore } from '../stores/useJobStore'

const store = useJobStore()
const route = useRoute()

onMounted(async () => {
  await store.fetchJob(route.params.id)
})

function formatDate(date) {
  return new Date(date).toLocaleDateString('en-EU', {
    year: 'numeric', month: 'long', day: 'numeric'
  })
}

function formatSalary(amount) {
  if (!amount) return ''
  return new Intl.NumberFormat('en-EU').format(amount)
}
</script>

<style scoped>
.job-detail-page { padding-bottom: 60px; }

.back-btn { padding: 24px 0 16px; }

.job-detail-layout {
  display: grid;
  grid-template-columns: 1fr 320px;
  gap: 24px;
}

.job-main { display: flex; flex-direction: column; gap: 24px; }
.job-sidebar { display: flex; flex-direction: column; gap: 20px; }

.job-header-top {
  display: flex;
  gap: 20px;
  margin-bottom: 20px;
}

.company-logo {
  width: 64px;
  height: 64px;
  background: var(--primary-light);
  color: var(--primary);
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 28px;
  font-weight: 800;
  flex-shrink: 0;
}

.job-header-info h1 {
  font-size: 1.5rem;
  font-weight: 800;
  margin-bottom: 8px;
}

.job-header-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  font-size: 13px;
  color: var(--text-muted);
}

.job-header-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 20px;
}

.apply-btn {
  width: fit-content;
  padding: 14px 32px;
  font-size: 16px;
}

.job-description {
  line-height: 1.8;
  color: var(--text);
  font-size: 15px;
}

.job-description h2 { font-size: 1.1rem; margin: 24px 0 12px; }
.job-description ul { padding-left: 20px; margin-bottom: 16px; }
.job-description li { margin-bottom: 6px; }
.job-description p { margin-bottom: 12px; }

.card h2 {
  font-size: 1.1rem;
  font-weight: 700;
  margin-bottom: 16px;
}

.card h3 {
  font-size: 15px;
  font-weight: 700;
  margin-bottom: 16px;
}

.tech-tags { display: flex; flex-wrap: wrap; gap: 8px; }

.tech-tag {
  background: var(--primary-light);
  color: var(--primary);
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 600;
}

.country-detail { display: flex; flex-direction: column; gap: 10px; margin-bottom: 16px; }

.c-item {
  display: flex;
  justify-content: space-between;
  font-size: 13px;
}

.c-label { color: var(--text-muted); }

.work-permit {
  font-size: 12px;
  color: var(--text-muted);
  line-height: 1.6;
  padding-top: 12px;
  border-top: 1px solid var(--border);
}

.apply-card p {
  font-size: 13px;
  color: var(--text-muted);
  margin-bottom: 16px;
}

.not-found {
  text-align: center;
  padding: 80px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
}

@media (max-width: 768px) {
  .job-detail-layout { grid-template-columns: 1fr; }
  .job-header-top { flex-direction: column; }
}
</style>