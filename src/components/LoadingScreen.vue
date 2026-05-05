<script setup>
import { ref, onMounted } from 'vue'

const emit = defineEmits(['done'])
const progress = ref(0)
const isHiding = ref(false)

onMounted(() => {
  // Animate progress bar
  const interval = setInterval(() => {
    progress.value += Math.random() * 15
    if (progress.value >= 100) {
      progress.value = 100
      clearInterval(interval)
      setTimeout(() => {
        isHiding.value = true
        setTimeout(() => emit('done'), 800)
      }, 500)
    }
  }, 150)
})
</script>

<template>
  <transition name="loader-fade">
    <div v-if="!isHiding" class="loading-screen">
      <div class="loader-content">

        <!-- Scissors Icon Animated -->
        <div class="scissors-wrapper">
          <svg class="scissors-svg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#d4af37" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="6" cy="6" r="3"/>
            <circle cx="6" cy="18" r="3"/>
            <line x1="20" y1="4" x2="8.12" y2="15.88"/>
            <line x1="14.47" y1="14.48" x2="20" y2="20"/>
            <line x1="8.12" y1="8.12" x2="12" y2="12"/>
          </svg>
          <div class="scissors-glow"></div>
        </div>

        <!-- Brand Name -->
        <div class="brand">
          <h1 class="brand-name">TOPBOY</h1>
          <p class="brand-sub">C U T S</p>
        </div>

        <!-- Tagline -->
        <p class="tagline">Crafting Timeless Looks With Precision</p>

        <!-- Progress Bar -->
        <div class="progress-wrapper">
          <div class="progress-bar">
            <div class="progress-fill" :style="{ width: progress + '%' }"></div>
          </div>
          <span class="progress-text">{{ Math.floor(progress) }}%</span>
        </div>

      </div>

      <!-- Background decorations -->
      <div class="bg-circle bg-circle-1"></div>
      <div class="bg-circle bg-circle-2"></div>
      <div class="bg-lines">
        <span v-for="i in 6" :key="i"></span>
      </div>
    </div>
  </transition>
</template>

<style scoped>
.loading-screen {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: #0a0a0a;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
  overflow: hidden;
}

/* Background decorations */
.bg-circle {
  position: absolute;
  border-radius: 50%;
  border: 1px solid rgba(212, 175, 55, 0.08);
  pointer-events: none;
}

.bg-circle-1 {
  width: 600px;
  height: 600px;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  animation: pulse-ring 3s ease-in-out infinite;
}

.bg-circle-2 {
  width: 400px;
  height: 400px;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  animation: pulse-ring 3s ease-in-out infinite 0.5s;
}

.bg-lines {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.bg-lines span {
  position: absolute;
  display: block;
  width: 1px;
  height: 100%;
  background: linear-gradient(to bottom, transparent, rgba(212, 175, 55, 0.05), transparent);
}

.bg-lines span:nth-child(1) { left: 15%; }
.bg-lines span:nth-child(2) { left: 30%; }
.bg-lines span:nth-child(3) { left: 45%; }
.bg-lines span:nth-child(4) { left: 60%; }
.bg-lines span:nth-child(5) { left: 75%; }
.bg-lines span:nth-child(6) { left: 90%; }

/* Main content */
.loader-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.5rem;
  z-index: 1;
}

/* Scissors */
.scissors-wrapper {
  position: relative;
  width: 90px;
  height: 90px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.scissors-svg {
  width: 70px;
  height: 70px;
  animation: scissors-snip 1.5s ease-in-out infinite;
  filter: drop-shadow(0 0 12px rgba(212, 175, 55, 0.6));
}

.scissors-glow {
  position: absolute;
  width: 90px;
  height: 90px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(212, 175, 55, 0.15) 0%, transparent 70%);
  animation: glow-pulse 1.5s ease-in-out infinite;
}

/* Brand */
.brand {
  text-align: center;
}

.brand-name {
  font-family: 'Playfair Display', serif;
  font-size: clamp(3rem, 8vw, 5rem);
  font-weight: 700;
  letter-spacing: 0.15em;
  color: #d4af37;
  margin: 0;
  animation: fadeInUp 0.8s ease-out forwards;
  text-shadow: 0 0 40px rgba(212, 175, 55, 0.3);
}

.brand-sub {
  font-family: 'Inter', sans-serif;
  font-size: clamp(0.875rem, 2vw, 1.125rem);
  font-weight: 300;
  letter-spacing: 0.8em;
  color: rgba(255, 255, 255, 0.5);
  margin: 0.25rem 0 0;
  animation: fadeInUp 0.8s ease-out 0.2s forwards;
  opacity: 0;
}

/* Tagline */
.tagline {
  font-family: 'Inter', sans-serif;
  font-size: clamp(0.75rem, 1.5vw, 0.9rem);
  color: rgba(255, 255, 255, 0.35);
  letter-spacing: 0.1em;
  text-transform: uppercase;
  margin: 0;
  animation: fadeInUp 0.8s ease-out 0.4s forwards;
  opacity: 0;
}

/* Progress */
.progress-wrapper {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  width: 280px;
  animation: fadeInUp 0.8s ease-out 0.6s forwards;
  opacity: 0;
}

.progress-bar {
  width: 100%;
  height: 2px;
  background-color: rgba(255, 255, 255, 0.1);
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, #d4af37, #f5d76e, #d4af37);
  background-size: 200% 100%;
  transition: width 0.3s ease;
  animation: shimmer-bar 1.5s linear infinite;
  box-shadow: 0 0 10px rgba(212, 175, 55, 0.8);
}

.progress-text {
  font-size: 0.75rem;
  color: rgba(212, 175, 55, 0.7);
  font-family: 'Inter', sans-serif;
  letter-spacing: 0.1em;
}

/* Animations */
@keyframes scissors-snip {
  0%, 100% { transform: rotate(0deg) scale(1); }
  25% { transform: rotate(-15deg) scale(1.05); }
  75% { transform: rotate(15deg) scale(1.05); }
}

@keyframes glow-pulse {
  0%, 100% { opacity: 0.5; transform: scale(1); }
  50% { opacity: 1; transform: scale(1.2); }
}

@keyframes pulse-ring {
  0%, 100% { transform: translate(-50%, -50%) scale(1); opacity: 0.5; }
  50% { transform: translate(-50%, -50%) scale(1.05); opacity: 1; }
}

@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes shimmer-bar {
  0% { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}

/* Exit transition */
.loader-fade-leave-active {
  transition: all 0.8s ease;
}

.loader-fade-leave-to {
  opacity: 0;
  transform: scale(1.05);
}
</style>
