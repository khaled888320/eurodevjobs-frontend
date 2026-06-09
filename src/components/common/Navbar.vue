<template>
    <nav class="navbar">
      <div class="navbar-inner">
  
        <!-- LOGO -->
        <RouterLink to="/" class="navbar-logo">
          🌍 Euro<span>DevJobs</span>
        </RouterLink>
  
        <!-- LINKS -->
        <div class="navbar-links" :class="{ open: menuOpen }">
          <RouterLink to="/" @click="menuOpen = false">Home</RouterLink>
          <RouterLink to="/jobs" @click="menuOpen = false">Jobs</RouterLink>
          <RouterLink to="/countries" @click="menuOpen = false">Countries</RouterLink>
          <RouterLink to="/interview" @click="menuOpen = false">Interview Prep</RouterLink>
        </div>
  
        <!-- ACTIONS -->
        <div class="navbar-actions">
          <template v-if="auth.isLoggedIn">
            <RouterLink to="/dashboard" class="btn btn-ghost">
              👤 {{ auth.user?.name }}
            </RouterLink>
            <button @click="auth.logout()" class="btn btn-outline">
              Logout
            </button>
          </template>
          <template v-else>
            <RouterLink to="/login" class="btn btn-ghost">Login</RouterLink>
            <RouterLink to="/register" class="btn btn-primary">Get Started</RouterLink>
          </template>
  
          <!-- HAMBURGER -->
          <button class="hamburger" @click="menuOpen = !menuOpen">
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
  
      </div>
    </nav>
  </template>
  
  <script setup>
  import { ref } from 'vue'
  import { useAuthStore } from '../../stores/useAuthStore'
  
  const auth = useAuthStore()
  const menuOpen = ref(false)
  </script>
  
  <style scoped>
  .hamburger {
    display: none;
    flex-direction: column;
    gap: 5px;
    cursor: pointer;
    background: none;
    border: none;
    padding: 4px;
  }
  
  .hamburger span {
    width: 24px;
    height: 2px;
    background: var(--text);
    border-radius: 2px;
    display: block;
  }
  
  @media (max-width: 768px) {
    .hamburger { display: flex; }
  
    .navbar-links {
      display: none;
      position: absolute;
      top: 68px;
      left: 0;
      right: 0;
      background: white;
      flex-direction: column;
      padding: 12px;
      border-bottom: 1px solid var(--border);
      box-shadow: 0 4px 12px rgba(0,0,0,0.08);
      gap: 4px;
    }
  
    .navbar-links.open { display: flex; }
  
    .navbar-links a {
      padding: 12px 16px;
      font-size: 15px;
    }
  }
  </style>