<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const isVisible = ref(false)

onMounted(() => {
  setTimeout(() => {
    isVisible.value = true
  }, 200)
})

const scrollToBooking = () => {
  router.push('/booking')
}

const goToServices = () => {
  router.push('/services')
}
</script>

<template>
  <section id="home" class="hero">
    <div class="hero-background">
      <img 
        src="https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=1920&q=80" 
        alt="Professional barbershop"
        class="hero-bg-image"
      />
    </div>
    <div class="hero-overlay"></div>
    <div class="hero-content" :class="{ 'visible': isVisible }">
      <div class="container">
        <div class="hero-text">
          <p class="hero-subtitle">PREMIUM GROOMING EXPERIENCE</p>
          <h1 class="hero-title">Crafting Timeless Looks With Precision</h1>
          <p class="hero-description">
            At TopBoy Cuts, grooming is more than a service — it's an art. 
            Step into a space where style, skill, and sophistication meet.
          </p>
          <div class="hero-buttons">
            <button class="btn-primary" @click="scrollToBooking">Book Appointment</button>
            <button class="btn-secondary" @click="goToServices">View Services</button>
          </div>
        </div>
      </div>
    </div>
    <div class="scroll-indicator">
      <div class="mouse"></div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.hero-background {
  position: absolute;
  inset: 0;
  z-index: 0;
}

.hero-bg-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
}

.hero-overlay {
  position: absolute;
  inset: 0;
  background: rgba(10,10,10,0.75);
  z-index: 1;
}

.hero-content {
  position: relative;
  z-index: 2;
  text-align: center;
  padding: 5rem 0 3rem;
  width: 100%;
  opacity: 0;
  transform: translateY(30px);
  transition: all 1s ease-out;
}

.hero-content.visible { opacity: 1; transform: translateY(0); }

.hero-subtitle {
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.2em;
  color: #d4af37;
  margin-bottom: 1rem;
  text-transform: uppercase;
}

.hero-title {
  font-size: 2rem;
  font-weight: 700;
  line-height: 1.2;
  margin-bottom: 1rem;
  background: linear-gradient(135deg, #ffffff 0%, #d4af37 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  padding: 0 1rem;
}

.hero-description {
  font-size: 0.95rem;
  max-width: 600px;
  margin: 0 auto 2rem;
  line-height: 1.7;
  color: #b0b0b0;
  padding: 0 1rem;
}

.hero-buttons {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  align-items: center;
  padding: 0 1.5rem;
}

.hero-buttons button { width: 100%; max-width: 320px; }

.scroll-indicator { display: none; }

@media (min-width: 640px) {
  .hero-content { padding: 7rem 0 4rem; }
  .hero-title { font-size: 2.75rem; }
  .hero-subtitle { font-size: 0.8rem; }
  .hero-buttons { flex-direction: row; justify-content: center; }
  .hero-buttons button { width: auto; }
  .scroll-indicator {
    display: block;
    position: absolute;
    bottom: 2rem;
    left: 50%;
    transform: translateX(-50%);
    animation: bounce 2s infinite;
  }
}

@media (min-width: 1024px) {
  .hero-content { padding: 8rem 0 4rem; }
  .hero-title { font-size: 4rem; }
  .hero-description { font-size: 1.125rem; }
}

.mouse {
  width: 28px;
  height: 45px;
  border: 2px solid #d4af37;
  border-radius: 14px;
  position: relative;
}

.mouse::before {
  content: '';
  position: absolute;
  top: 6px;
  left: 50%;
  transform: translateX(-50%);
  width: 4px;
  height: 8px;
  background-color: #d4af37;
  border-radius: 2px;
  animation: scrollAnim 1.5s infinite;
}

@keyframes bounce {
  0%, 100% { transform: translateX(-50%) translateY(0); }
  50% { transform: translateX(-50%) translateY(-8px); }
}

@keyframes scrollAnim {
  0% { opacity: 1; transform: translateX(-50%) translateY(0); }
  100% { opacity: 0; transform: translateX(-50%) translateY(12px); }
}
</style>
