<template>
    <footer>
      <div class="footer-inner">
        <div class="footer-grid">
  
          <div>
            <div class="footer-logo">🌍 Euro<span>DevJobs</span></div>
            <p class="footer-desc">Find your dream developer job in Europe. We help developers from all over the world land jobs in top European tech companies.</p>
          </div>
  
          <div>
            <div class="footer-title">Jobs</div>
            <ul class="footer-links">
              <li><RouterLink to="/jobs">All Jobs</RouterLink></li>
              <li><RouterLink to="/jobs?type=remote">Remote Jobs</RouterLink></li>
              <li><RouterLink to="/jobs?experience=senior">Senior Jobs</RouterLink></li>
              <li><RouterLink to="/jobs?experience=junior">Junior Jobs</RouterLink></li>
            </ul>
          </div>
  
          <div>
            <div class="footer-title">Countries</div>
            <ul class="footer-links">
              <li><RouterLink to="/countries/NO">🇳🇴 Norway</RouterLink></li>
              <li><RouterLink to="/countries/CH">🇨🇭 Switzerland</RouterLink></li>
              <li><RouterLink to="/countries/DE">🇩🇪 Germany</RouterLink></li>
              <li><RouterLink to="/countries/NL">🇳🇱 Netherlands</RouterLink></li>
            </ul>
          </div>
  
          <div>
            <div class="footer-title">Interview Prep</div>
            <ul class="footer-links">
              <li><RouterLink to="/interview">All Questions</RouterLink></li>
              <li><RouterLink to="/interview/php">PHP</RouterLink></li>
              <li><RouterLink to="/interview/vuejs">Vue.js</RouterLink></li>
              <li><RouterLink to="/interview/laravel">Laravel</RouterLink></li>
            </ul>
          </div>
  
        </div>
  
        <div class="footer-bottom">
          <p>© 2026 EuroDevJobs — Built with ❤️ for developers seeking European opportunities</p>
        </div>
      </div>
    </footer>
  </template>
  
  <script setup>
  </script>