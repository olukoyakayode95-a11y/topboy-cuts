<script setup>
import BookingSection from '../components/Booking.vue'
</script>

<template>
  <div class="contact-page">
    <div class="page-header">
      <div class="container">
        <h1>Contact Us</h1>
        <p>Book your appointment or get in touch</p>
      </div>
    </div>
    
    <BookingSection />
  </div>
</template>

<style scoped>
.page-header {
  background: linear-gradient(135deg, var(--primary-bg) 0%, var(--secondary-bg) 100%);
  padding: 8rem 0 4rem;
  text-align: center;
  border-bottom: 3px solid var(--accent-gold);
}

.page-header h1 {
  font-size: clamp(2.5rem, 5vw, 4rem);
  margin-bottom: 1rem;
}

.page-header p {
  font-size: 1.25rem;
  color: var(--text-secondary);
}
</style>
