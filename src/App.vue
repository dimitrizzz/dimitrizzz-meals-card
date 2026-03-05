<template>
  <div class="app-container">
    <Sidebar />
    <main class="main-content">
      <router-view />
    </main>

    <footer class="site-footer">
      <div class="footer-inner">
        <span class="footer-text">
          Powered by Entersoft · Softone 2025. All rights reserved
        </span>

        <a href="#" class="terms-link">
          Όροι &amp; Προϋποθέσεις
        </a>
      </div>
    </footer>
  </div>
</template>

<script setup>
import Sidebar from '@/components/Sidebar.vue'
import '@/style.css'
</script>
