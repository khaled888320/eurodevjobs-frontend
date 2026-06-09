<template>
    <div class="home">
  
      <!-- HERO -->
      <section class="hero">
        <div class="container">
          <div class="hero-content">
            <div class="hero-badge">🚀 500+ Jobs in Europe</div>
            <h1>Find Your Dream <span>Developer Job</span> in Europe</h1>
            <p>Discover top tech opportunities in Norway, Switzerland, Germany and more. We help developers land jobs in Europe's best companies.</p>
  
            <!-- SEARCH BAR -->
            <div class="hero-search">
              <div class="search-input-wrap">
                <span class="search-icon">🔍</span>
                <input
                  v-model="searchQuery"
                  type="text"
                  placeholder="Search jobs, companies, technologies..."
                  @keyup.enter="handleSearch"
                />
              </div>
              <button class="btn btn-primary" @click="handleSearch">
                Search Jobs
              </button>
            </div>
  
            <!-- POPULAR SEARCHES -->
            <div class="popular-searches">
              <span>Popular:</span>
              <button
                v-for="tag in popularTags"
                :key="tag"
                @click="searchFor(tag)"
                class="tag-btn"
              >
                {{ tag }}
              </button>
            </div>
          </div>
        </div>
      </section>
  
      <!-- STATS -->
      <section class="stats-section">
        <div class="container">
          <div class="stats-grid">
            <div class="stat-item">
              <div class="stat-num">{{ store.stats.total_jobs || '500' }}+</div>
              <div class="stat-label">Active Jobs</div>
            </div>
            <div class="stat-item">
              <div class="stat-num">{{ store.stats.total_countries || '11' }}</div>
              <div class="stat-label">Countries</div>
            </div>
            <div class="stat-item">
              <div class="stat-num">{{ store.stats.total_categories || '10' }}+</div>
              <div class="stat-label">Tech Categories</div>
            </div>
            <div class="stat-item">
              <div class="stat-num">Free</div>
              <div class="stat-label">Always Free</div>
            </div>
          </div>
        </div>
      </section>
  
      <!-- FEATURED JOBS -->
      <section class="section">
        <div class="container">
          <div class="section-header">
            <div>
              <h2 class="section-title">Featured Jobs</h2>
              <p class="section-subtitle">Hand-picked opportunities from top European companies</p>
            </div>
            <RouterLink to="/jobs" class="btn btn-outline">View All Jobs →</RouterLink>
          </div>
  
          <div v-if="store.loading" class="loading">
            <div class="spinner"></div>
          </div>
  
          <div v-else class="jobs-grid">
            <JobCard
              v-for="job in store.featuredJobs.slice(0, 6)"
              :key="job.id"
              :job="job"
            />
            <div v-if="store.featuredJobs.length === 0" class="no-jobs">
              <p>No featured jobs yet. Check back soon!</p>
            </div>
          </div>
        </div>
      </section>
  
      <!-- COUNTRIES -->
      <section class="section countries-section">
        <div class="container">
          <h2 class="section-title">Browse by Country</h2>
          <p class="section-subtitle">Explore opportunities across Europe</p>
  
          <div class="countries-grid">
            <RouterLink
              v-for="country in store.countries.slice(0, 8)"
              :key="country.id"
              :to="`/countries/${country.code}`"
              class="country-card"
            >
              <span class="country-flag">{{ country.flag }}</span>
              <span class="country-name">{{ country.name }}</span>
              <span class="country-jobs">{{ country.jobs_count || 0 }} jobs</span>
            </RouterLink>
          </div>
        </div>
      </section>
  
      <!-- INTERVIEW PREP -->
      <section class="section interview-section">
        <div class="container">
          <div class="interview-banner">
            <div class="interview-text">
              <h2>Prepare for Your Interview 🎯</h2>
              <p>Practice with hundreds of real interview questions for PHP, Laravel, Vue.js and more.</p>
              <RouterLink to="/interview" class="btn btn-primary">Start Preparing →</RouterLink>
            </div>
            <div class="interview-stats">
              <div class="i-stat">
                <div class="i-num">500+</div>
                <div class="i-label">Questions</div>
              </div>
              <div class="i-stat">
                <div class="i-num">10</div>
                <div class="i-label">Categories</div>
              </div>
              <div class="i-stat">
                <div class="i-num">3</div>
                <div class="i-label">Difficulty Levels</div>
              </div>
            </div>
          </div>
        </div>
      </section>
  
    </div>
  </template>
  
  <script setup>
  import { ref, onMounted } from 'vue'
  import { useRouter } from 'vue-router'
  import { useJobStore } from '../stores/useJobStore'
  import JobCard from '../components/jobs/JobCard.vue'
  
  const store = useJobStore()
  const router = useRouter()
  const searchQuery = ref('')
  
  const popularTags = ['Vue.js', 'Laravel', 'PHP', 'React', 'Remote', 'Senior']
  
  onMounted(async () => {
    await Promise.all([
      store.fetchFeaturedJobs(),
      store.fetchCountries(),
      store.fetchStats(),
    ])
  })
  
  function handleSearch() {
    if (searchQuery.value) {
      router.push(`/jobs?search=${searchQuery.value}`)
    } else {
      router.push('/jobs')
    }
  }
  
  function searchFor(tag) {
    router.push(`/jobs?search=${tag}`)
  }
  </script>
  
  <style scoped>
  /* HERO */
  .hero {
    background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #06b6d4 100%);
    padding: 100px 0 80px;
    color: white;
    position: relative;
    overflow: hidden;
  }
  
  .hero::before {
    content: '';
    position: absolute;
    top: -50%;
    right: -20%;
    width: 600px;
    height: 600px;
    background: rgba(255,255,255,0.05);
    border-radius: 50%;
  }
  
  .hero-content {
    max-width: 700px;
    position: relative;
    z-index: 1;
  }
  
  .hero-badge {
    display: inline-block;
    background: rgba(255,255,255,0.2);
    border: 1px solid rgba(255,255,255,0.3);
    padding: 6px 16px;
    border-radius: 20px;
    font-size: 13px;
    font-weight: 600;
    margin-bottom: 24px;
  }
  
  .hero h1 {
    font-size: clamp(2rem, 5vw, 3.5rem);
    font-weight: 800;
    line-height: 1.15;
    margin-bottom: 16px;
  }
  
  .hero h1 span { color: #fde68a; }
  
  .hero p {
    font-size: 18px;
    opacity: 0.9;
    margin-bottom: 36px;
    line-height: 1.6;
  }
  
  /* SEARCH */
  .hero-search {
    display: flex;
    gap: 12px;
    margin-bottom: 20px;
  }
  
  .search-input-wrap {
    flex: 1;
    display: flex;
    align-items: center;
    background: white;
    border-radius: var(--radius);
    padding: 0 16px;
    gap: 12px;
  }
  
  .search-icon { font-size: 18px; }
  
  .search-input-wrap input {
    flex: 1;
    border: none;
    outline: none;
    font-size: 15px;
    font-family: 'Plus Jakarta Sans', sans-serif;
    color: var(--text);
    padding: 14px 0;
    background: transparent;
  }
  
  /* POPULAR */
  .popular-searches {
    display: flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
  }
  
  .popular-searches span {
    font-size: 13px;
    opacity: 0.8;
  }
  
  .tag-btn {
    background: rgba(255,255,255,0.15);
    border: 1px solid rgba(255,255,255,0.3);
    color: white;
    padding: 4px 12px;
    border-radius: 20px;
    font-size: 12px;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.2s;
    font-family: 'Plus Jakarta Sans', sans-serif;
  }
  
  .tag-btn:hover { background: rgba(255,255,255,0.25); }
  
  /* STATS */
  .stats-section {
    padding: 32px 0;
    background: white;
    border-bottom: 1px solid var(--border);
  }
  
  .stats-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 24px;
    text-align: center;
  }
  
  .stat-num {
    font-size: 2rem;
    font-weight: 800;
    color: var(--primary);
    margin-bottom: 4px;
  }
  
  .stat-label {
    font-size: 13px;
    color: var(--text-muted);
    font-weight: 500;
  }
  
  /* SECTION HEADER */
  .section-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    margin-bottom: 36px;
  }
  
  /* JOBS GRID */
  .jobs-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 20px;
  }
  
  /* COUNTRIES */
  .countries-section { background: var(--bg); }
  
  .countries-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 16px;
  }
  
  .country-card {
    background: white;
    border: 1.5px solid var(--border);
    border-radius: var(--radius);
    padding: 20px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
    text-decoration: none;
    transition: all 0.2s;
    text-align: center;
  }
  
  .country-card:hover {
    border-color: var(--primary);
    transform: translateY(-2px);
    box-shadow: 0 8px 24px rgba(99,102,241,0.1);
  }
  
  .country-flag { font-size: 2rem; }
  .country-name { font-size: 14px; font-weight: 600; color: var(--text); }
  .country-jobs { font-size: 12px; color: var(--text-muted); }
  
  /* INTERVIEW BANNER */
  .interview-banner {
    background: linear-gradient(135deg, #0f172a, #1e293b);
    border-radius: var(--radius-lg);
    padding: 48px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 48px;
    color: white;
  }
  
  .interview-text h2 {
    font-size: 2rem;
    font-weight: 800;
    margin-bottom: 12px;
  }
  
  .interview-text p {
    color: #94a3b8;
    margin-bottom: 24px;
    font-size: 16px;
  }
  
  .interview-stats {
    display: flex;
    gap: 48px;
    flex-shrink: 0;
  }
  
  .i-num {
    font-size: 2.5rem;
    font-weight: 800;
    color: var(--primary);
  }
  
  .i-label {
    font-size: 13px;
    color: #64748b;
  }
  
  .no-jobs {
    grid-column: 1 / -1;
    text-align: center;
    padding: 48px;
    color: var(--text-muted);
  }
  
  @media (max-width: 768px) {
    .hero { padding: 60px 0 48px; }
    .hero-search { flex-direction: column; }
    .stats-grid { grid-template-columns: repeat(2, 1fr); }
    .jobs-grid { grid-template-columns: 1fr; }
    .countries-grid { grid-template-columns: repeat(2, 1fr); }
    .section-header { flex-direction: column; align-items: flex-start; gap: 16px; }
    .interview-banner { flex-direction: column; padding: 32px 24px; }
    .interview-stats { gap: 24px; }
  }
  </style>