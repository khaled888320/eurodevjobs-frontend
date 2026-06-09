<template>
    <RouterLink :to="`/jobs/${job.id}`" class="job-card">
  
      <div class="job-card-header">
        <div class="job-company-logo">
          {{ job.company.charAt(0) }}
        </div>
        <div class="job-meta">
          <div class="job-company">{{ job.company }}</div>
          <div class="job-location">
            {{ job.country?.flag }} {{ job.city }}, {{ job.country?.name }}
          </div>
        </div>
        <div class="job-featured" v-if="job.is_featured">⭐</div>
      </div>
  
      <h3 class="job-title">{{ job.title }}</h3>
  
      <div class="job-tags">
        <span class="badge badge-primary">{{ job.category?.name }}</span>
        <span class="badge badge-gray">{{ job.type }}</span>
        <span class="badge" :class="experienceBadge">{{ job.experience }}</span>
      </div>
  
      <div class="job-footer">
        <div class="job-salary" v-if="job.salary_min">
          💰 {{ formatSalary(job.salary_min) }} – {{ formatSalary(job.salary_max) }} {{ job.currency }}
        </div>
        <div class="job-salary text-muted" v-else>
          💰 Salary not specified
        </div>
        <div class="job-date">{{ formatDate(job.created_at) }}</div>
      </div>
  
    </RouterLink>
  </template>
  
  <script setup>
  const props = defineProps({
    job: {
      type: Object,
      required: true
    }
  })
  
  const experienceBadge = {
    junior: 'badge-success',
    mid: 'badge-warning',
    senior: 'badge-danger',
    lead: 'badge-primary',
  }[props.job.experience] || 'badge-gray'
  
  function formatSalary(amount) {
    if (!amount) return ''
    return new Intl.NumberFormat('en-EU').format(amount)
  }
  
  function formatDate(date) {
    return new Date(date).toLocaleDateString('en-EU', {
      month: 'short',
      day: 'numeric'
    })
  }
  </script>
  
  <style scoped>
  .job-card {
    background: white;
    border: 1.5px solid var(--border);
    border-radius: var(--radius-lg);
    padding: 24px;
    text-decoration: none;
    display: flex;
    flex-direction: column;
    gap: 16px;
    transition: all 0.2s;
  }
  
  .job-card:hover {
    border-color: var(--primary);
    transform: translateY(-2px);
    box-shadow: 0 8px 32px rgba(99,102,241,0.1);
  }
  
  .job-card-header {
    display: flex;
    align-items: center;
    gap: 12px;
  }
  
  .job-company-logo {
    width: 48px;
    height: 48px;
    background: var(--primary-light);
    color: var(--primary);
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 20px;
    font-weight: 800;
    flex-shrink: 0;
  }
  
  .job-meta { flex: 1; }
  
  .job-company {
    font-size: 14px;
    font-weight: 600;
    color: var(--text);
    margin-bottom: 2px;
  }
  
  .job-location {
    font-size: 12px;
    color: var(--text-muted);
  }
  
  .job-title {
    font-size: 16px;
    font-weight: 700;
    color: var(--text);
    line-height: 1.4;
  }
  
  .job-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }
  
  .job-footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-top: 12px;
    border-top: 1px solid var(--border);
  }
  
  .job-salary {
    font-size: 13px;
    font-weight: 600;
    color: var(--text);
  }
  
  .text-muted { color: var(--text-muted) !important; font-weight: 400 !important; }
  
  .job-date {
    font-size: 12px;
    color: var(--text-muted);
  }
  </style>