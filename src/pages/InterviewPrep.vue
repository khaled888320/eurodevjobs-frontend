<template>
    <div class="interview-page">
  
      <div class="page-header">
        <div class="container">
          <h1>🎯 Interview Preparation</h1>
          <p>Practice with real interview questions used by top European companies</p>
        </div>
      </div>
  
      <div class="container">
  
        <!-- CATEGORIES -->
        <div class="categories-section">
          <h2>Choose a Technology</h2>
          <div class="categories-grid">
            <RouterLink
              v-for="cat in store.categories"
              :key="cat.id"
              :to="`/interview/${cat.slug}`"
              class="category-card"
            >
              <div class="cat-icon">{{ cat.icon }}</div>
              <div class="cat-name">{{ cat.name }}</div>
              <div class="cat-count">{{ cat.jobs_count || 0 }} jobs</div>
            </RouterLink>
          </div>
        </div>
  
      
         <!-- TIPS -->
         <div class="tips-grid">
  <a href="/interview/php" class="tip-card">
    <div class="tip-icon">📚</div>
    <h3>Master the Basics First</h3>
    <p>European companies test fundamentals deeply. Know PHP, JavaScript, and SQL basics perfectly.</p>
  </a>

  <a href="https://security-demo-one.vercel.app" target="_blank" class="tip-card">
    <div class="tip-icon">🔐</div>
    <h3>Know Security (OWASP)</h3>
    <p>European companies care deeply about security. Know OWASP Top 10, SQL Injection, XSS, CSRF.</p>
  </a>

  <a href="https://github.com/khaled888320" target="_blank" class="tip-card">
    <div class="tip-icon">💻</div>
    <h3>Build Real Projects</h3>
    <p>Have 3-5 projects on GitHub. Show E-Commerce, API, Security demos on your portfolio.</p>
  </a>

  <a href="/interview" class="tip-card">
    <div class="tip-icon">🗣️</div>
    <h3>Explain Your Thinking</h3>
    <p>Interviewers want to see HOW you think. Talk through your reasoning step by step.</p>
  </a>

  <a href="/interview" class="tip-card">
  <div class="tip-icon">🌍</div>
  <h3>English is Essential</h3>
    <p>Most European tech companies work in English. Practice explaining technical concepts clearly.</p>
  </a>

  <a href="/interview/javascript" class="tip-card">
    <div class="tip-icon">⚡</div>
    <h3>Know Big O Notation</h3>
    <p>Senior positions require algorithm knowledge. Understand O(n), O(log n), O(n²).</p>
  </a>

  <a href="/interview/fullstack" class="tip-card">
    <div class="tip-icon">🏗️</div>
    <h3>System Design Basics</h3>
    <p>Senior roles ask system design questions. Practice designing URL shorteners, e-commerce systems.</p>
  </a>

  <a href="/jobs" class="tip-card">
    <div class="tip-icon">🎯</div>
    <h3>Research the Company</h3>
    <p>Before interview, research the company's tech stack, products, and culture.</p>
  </a>

  <a href="/interview/php" class="tip-card">
    <div class="tip-icon">📝</div>
    <h3>Prepare Your Stories</h3>
    <p>Use STAR method for behavioral questions. Prepare 5-6 stories from your experience.</p>
  </a>

  <a href="/countries" class="tip-card">
    <div class="tip-icon">💰</div>
    <h3>Know Your Worth</h3>
    <p>Norway: 60k-120k EUR. Switzerland: 80k-150k CHF. Don't undersell yourself!</p>
  </a>
</div>

<!-- PROCESS -->
<div class="process-section">
  <h2>Typical Interview Process 🗺️</h2>
  <div class="process-steps">
    <div class="process-step">
      <div class="step-num">1</div>
      <div class="step-content">
        <h3>CV Screening</h3>
        <p>HR reviews your CV and LinkedIn. Make sure your portfolio links work!</p>
      </div>
    </div>
    <div class="process-arrow">→</div>
    <div class="process-step">
      <div class="step-num">2</div>
      <div class="step-content">
        <h3>HR Call</h3>
        <p>30 min call about your experience, salary expectations, and motivation.</p>
      </div>
    </div>
    <div class="process-arrow">→</div>
    <div class="process-step">
      <div class="step-num">3</div>
      <div class="step-content">
        <h3>Technical Test</h3>
        <p>Take-home or live coding. Usually 2-4 hours. Show clean, secure code.</p>
      </div>
    </div>
    <div class="process-arrow">→</div>
    <div class="process-step">
      <div class="step-num">4</div>
      <div class="step-content">
        <h3>Technical Interview</h3>
        <p>Deep dive on your solution. System design. Algorithm questions.</p>
      </div>
    </div>
    <div class="process-arrow">→</div>
    <div class="process-step">
      <div class="step-num">5</div>
      <div class="step-content">
        <h3>Offer! 🎉</h3>
        <p>Negotiate salary, start date, remote work policy.</p>
      </div>
    </div>
  </div>
</div>
        
  
      </div>
    </div>
  </template>
  
  <script setup>
  import { onMounted } from 'vue'
  import { useJobStore } from '../stores/useJobStore'
  
  const store = useJobStore()
  
  onMounted(async () => {
    await store.fetchCategories()
  })
  </script>
  
