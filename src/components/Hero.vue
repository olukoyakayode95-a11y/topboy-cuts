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
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 0;
}

.hero-bg-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
}

.hero::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-image: 
    repeating-linear-gradient(
      0deg,
      transparent,
      transparent 2px,
      rgba(212, 175, 55, 0.03) 2px,
      rgba(212, 175, 55, 0.03) 4px
    );
  pointer-events: none;
}

.hero-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(
    135deg,
    rgba(10, 10, 10, 0.85) 0%,
    rgba(10, 10, 10, 0.7) 50%,
    rgba(10, 10, 10, 0.85) 100%
  );
  z-index: 1;
  pointer-events: none;
}

.hero-content {
  position: relative;
  z-index: 1;
  text-align: center;
  padding: 8rem 0 4rem;
  opacity: 0;
  transform: translateY(30px);
  transition: all 1s ease-out;
}

.hero-content.visible {
  opacity: 1;
  transform: translateY(0);
}

.hero-subtitle {
  font-size: 0.875rem;
  font-weight: 600;
  letter-spacing: 0.2em;
  color: var(--accent-gold);
  margin-bottom: 1.5rem;
  text-transform: uppercase;
}

.hero-title {
  font-size: clamp(2.5rem, 6vw, 5rem);
  font-weight: 700;
  line-height: 1.1;
  margin-bottom: 1.5rem;
  background: linear-gradient(135deg, #ffffff 0%, #d4af37 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.hero-description {
  font-size: clamp(1rem, 2vw, 1.25rem);
  max-width: 700px;
  margin: 0 auto 3rem;
  line-height: 1.8;
  color: var(--text-secondary);
}

.hero-buttons {
  display: flex;
  gap: 1.5rem;
  justify-content: center;
  flex-wrap: wrap;
}

.scroll-indicator {
  position: absolute;
  bottom: 3rem;
  left: 50%;
  transform: translateX(-50%);
  animation: bounce 2s infinite;
}

.mouse {
  width: 30px;
  height: 50px;
  border: 2px solid var(--accent-gold);
  border-radius: 15px;
  position: relative;
}

.mouse::before {
  content: '';
  position: absolute;
  top: 8px;
  left: 50%;
  transform: translateX(-50%);
  width: 4px;
  height: 8px;
  background-color: var(--accent-gold);
  border-radius: 2px;
  animation: scroll 1.5s infinite;
}

@keyframes bounce {
  0%, 100% {
    transform: translateX(-50%) translateY(0);
  }
  50% {
    transform: translateX(-50%) translateY(-10px);
  }
}

@keyframes scroll {
  0% {
    opacity: 1;
    transform: translateX(-50%) translateY(0);
  }
  100% {
    opacity: 0;
    transform: translateX(-50%) translateY(15px);
  }
}

@media (max-width: 768px) {
  .hero-content {
    padding: 6rem 0 3rem;
  }
  .hero-buttons {
    flex-direction: column;
    align-items: center;
  }
  .hero-buttons button {
    width: 100%;
    max-width: 300px;
  }
  .scroll-indicator {
    bottom: 2rem;
  }
}

@media (max-width: 480px) {
  .hero-content {
    padding: 5rem 0 3rem;
  }
  .hero-subtitle {
    font-size: 0.75rem;
    letter-spacing: 0.15em;
  }
  .hero-buttons button {
    max-width: 100%;
  }
  .scroll-indicator {
    display: none;
  }
}

@media (max-width: 375px) {
  .hero-content {
    padding: 4.5rem 0 2.5rem;
  }
  .hero-description {
    font-size: 0.9rem;
  }
}

@media (max-width: 320px) {
  .hero-content {
    padding: 4rem 0 2rem;
  }
}
</style>
