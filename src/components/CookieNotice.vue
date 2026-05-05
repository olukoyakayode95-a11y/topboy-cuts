<script setup>
import { ref, onMounted } from 'vue'

const isVisible = ref(false)

onMounted(() => {
  const accepted = localStorage.getItem('cookieAccepted')
  if (!accepted) {
    setTimeout(() => {
      isVisible.value = true
    }, 2000)
  }
})

const accept = () => {
  localStorage.setItem('cookieAccepted', 'true')
  isVisible.value = false
}

const decline = () => {
  localStorage.setItem('cookieAccepted', 'false')
  isVisible.value = false
}
</script>

<template>
  <transition name="cookie-slide">
    <div v-if="isVisible" class="cookie-notice">
      <div class="cookie-content">
        <div class="cookie-icon">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M12 2a10 10 0 1 0 10 10 4 4 0 0 1-5-5 4 4 0 0 1-5-5"/>
            <path d="M8.5 8.5v.01"/>
            <path d="M16 15.5v.01"/>
            <path d="M12 12v.01"/>
          </svg>
        </div>
        <div class="cookie-text">
          <p>
            We use cookies to enhance your experience on our website. 
            By continuing to browse, you agree to our 
            <router-link to="/privacy" class="cookie-link">Privacy Policy</router-link> and 
            <router-link to="/privacy" class="cookie-link">Terms of Service</router-link>.
          </p>
        </div>
        <div class="cookie-actions">
          <button class="btn-accept" @click="accept">Accept All</button>
          <button class="btn-decline" @click="decline">Decline</button>
        </div>
      </div>
    </div>
  </transition>
</template>

<style scoped>
.cookie-notice {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  background-color: var(--secondary-bg);
  border-top: 2px solid var(--accent-gold);
  z-index: 9998;
  box-shadow: 0 -10px 40px rgba(0, 0, 0, 0.4);
}

.cookie-content {
  max-width: 1400px;
  margin: 0 auto;
  padding: 1.25rem 2rem;
  display: flex;
  align-items: center;
  gap: 1.5rem;
  flex-wrap: wrap;
}

.cookie-icon {
  width: 36px;
  height: 36px;
  color: var(--accent-gold);
  flex-shrink: 0;
}

.cookie-icon svg {
  width: 100%;
  height: 100%;
}

.cookie-text {
  flex: 1;
  min-width: 200px;
}

.cookie-text p {
  font-size: 0.9rem;
  color: var(--text-secondary);
  line-height: 1.6;
  margin: 0;
}

.cookie-link {
  color: var(--accent-gold);
  text-decoration: underline;
  transition: color 0.3s ease;
}

.cookie-link:hover {
  color: var(--text-primary);
}

.cookie-actions {
  display: flex;
  gap: 1rem;
  flex-shrink: 0;
}

.btn-accept {
  background-color: var(--accent-gold);
  color: var(--primary-bg);
  border: none;
  padding: 0.6rem 1.5rem;
  font-size: 0.875rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  cursor: pointer;
  transition: all 0.3s ease;
}

.btn-accept:hover {
  background-color: var(--text-primary);
  transform: translateY(-2px);
}

.btn-decline {
  background-color: transparent;
  color: var(--text-muted);
  border: 1px solid var(--border-color);
  padding: 0.6rem 1.5rem;
  font-size: 0.875rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  cursor: pointer;
  transition: all 0.3s ease;
}

.btn-decline:hover {
  border-color: var(--text-muted);
  color: var(--text-primary);
}

/* Slide up animation */
.cookie-slide-enter-active,
.cookie-slide-leave-active {
  transition: all 0.5s ease;
}

.cookie-slide-enter-from,
.cookie-slide-leave-to {
  transform: translateY(100%);
  opacity: 0;
}

@media (max-width: 768px) {
  .cookie-content {
    padding: 1rem 1.5rem;
    gap: 1rem;
  }

  .cookie-icon {
    display: none;
  }

  .cookie-actions {
    width: 100%;
  }

  .btn-accept,
  .btn-decline {
    flex: 1;
    text-align: center;
  }
}
</style>
