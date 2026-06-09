<template>
  <div class="app">
    <Navbar />
    <RouterView />
    <Footer />
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import Navbar from './components/common/Navbar.vue'
import Footer from './components/common/Footer.vue'
import { useAuthStore } from './stores/useAuthStore'

const auth = useAuthStore()

onMounted(() => {
  auth.fetchUser()
})
</script>