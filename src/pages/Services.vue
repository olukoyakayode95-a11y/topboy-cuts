<script setup>
import Services from '../components/Services.vue'
import Pricing from '../components/Pricing.vue'
</script>

<template>
  <main>
    <div class="page-header">
      <div class="container">
        <p class="page-label">WHAT WE OFFER</p>
        <h1 class="page-title">Our Services</h1>
        <div class="divider"></div>
      </div>
    </div>
    <Services />
    <Pricing />
  </main>
</template>

<style scoped>
.page-header {
  background-color: var(--primary-bg);
  padding: 8rem 0 4rem;
  text-align: center;
  border-bottom: 1px solid var(--border-color);
}

.page-label {
  font-size: 0.875rem;
  font-weight: 600;
  letter-spacing: 0.2em;
  color: var(--accent-gold);
  margin-bottom: 1rem;
  text-transform: uppercase;
}

.page-title {
  font-size: clamp(2.5rem, 5vw, 4rem);
  margin-bottom: 1.5rem;
}

.divider {
  width: 80px;
  height: 3px;
  background-color: var(--accent-gold);
  margin: 0 auto;
}
</style>
