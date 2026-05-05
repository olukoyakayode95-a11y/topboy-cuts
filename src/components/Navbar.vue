<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const isScrolled = ref(false)
const isMobileMenuOpen = ref(false)
const scrollProgress = ref(0)

const handleScroll = () => {
  isScrolled.value = window.scrollY > 50
  const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight
  scrollProgress.value = (window.scrollY / windowHeight) * 100
}

const navigateTo = (path) => {
  router.push(path)
  isMobileMenuOpen.value = false
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<template>
  <nav class="navbar" :class="{ 'scrolled': isScrolled }">
    <div class="scroll-progress" :style="{ width: scrollProgress + '%' }"></div>
    <div class="container">
      <div class="nav-content">

        <div class="logo" @click="navigateTo('/')">
          <div class="logo-icon">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#d4af37" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="6" cy="6" r="3"/>
              <circle cx="6" cy="18" r="3"/>
              <line x1="20" y1="4" x2="8.12" y2="15.88"/>
              <line x1="14.47" y1="14.48" x2="20" y2="20"/>
              <line x1="8.12" y1="8.12" x2="12" y2="12"/>
            </svg>
          </div>
          <div class="logo-text">
            <span class="logo-main">TOPBOY</span>
            <span class="logo-sub">CUTS</span>
          </div>
        </div>

        <div class="nav-links" :class="{ 'mobile-open': isMobileMenuOpen }">
          <router-link to="/" @click="isMobileMenuOpen = false">Home</router-link>
          <router-link to="/about" @click="isMobileMenuOpen = false">About</router-link>
          <router-link to="/services" @click="isMobileMenuOpen = false">Services</router-link>
          <router-link to="/pricing" @click="isMobileMenuOpen = false">Pricing</router-link>
          <router-link to="/gallery" @click="isMobileMenuOpen = false">Gallery</router-link>
          <router-link to="/team" @click="isMobileMenuOpen = false">Team</router-link>
          <router-link to="/faq" @click="isMobileMenuOpen = false">FAQ</router-link>
          <router-link to="/booking" class="btn-nav" @click="isMobileMenuOpen = false">Book Now</router-link>
        </div>

        <button
          class="mobile-toggle"
          @click="isMobileMenuOpen = !isMobileMenuOpen"
          :class="{ 'active': isMobileMenuOpen }"
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

      </div>
    </div>
  </nav>
</template>

<style scoped>
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  padding: 1.25rem 0;
  transition: all 0.3s ease;
  background-color: transparent;
}

.navbar.scrolled {
  background-color: rgba(10, 10, 10, 0.97);
  backdrop-filter: blur(10px);
  padding: 0.875rem 0;
  box-shadow: 0 2px 20px rgba(0, 0, 0, 0.5);
}

.scroll-progress {
  position: absolute;
  bottom: 0;
  left: 0;
  height: 3px;
  background: var(--accent-gold);
  transition: width 0.1s ease;
  box-shadow: 0 0 10px var(--accent-gold);
}

.nav-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

/* Logo */
.logo {
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.6rem;
  text-decoration: none;
  transition: all 0.3s ease;
  flex-shrink: 0;
}

.logo-icon {
  width: 36px;
  height: 36px;
  flex-shrink: 0;
}

.logo-icon svg {
  width: 100%;
  height: 100%;
}

.logo-text {
  display: flex;
  flex-direction: column;
  line-height: 1;
}

.logo-main {
  font-family: 'Playfair Display', serif;
  font-size: 1.1rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  color: var(--accent-gold);
}

.logo-sub {
  font-family: 'Inter', sans-serif;
  font-size: 0.6rem;
  font-weight: 600;
  letter-spacing: 0.3em;
  color: var(--text-secondary);
  text-transform: uppercase;
}

/* Desktop Nav Links */
.nav-links {
  display: flex;
  gap: 2rem;
  align-items: center;
}

.nav-links a {
  font-size: 0.875rem;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  position: relative;
  transition: color 0.3s ease;
  color: var(--text-primary);
  text-decoration: none;
  white-space: nowrap;
}

.nav-links a:not(.btn-nav)::after {
  content: '';
  position: absolute;
  bottom: -4px;
  left: 0;
  width: 0;
  height: 2px;
  background-color: var(--accent-gold);
  transition: width 0.3s ease;
}

.nav-links a:not(.btn-nav):hover::after,
.nav-links a.router-link-active:not(.btn-nav)::after {
  width: 100%;
}

.nav-links a.router-link-active:not(.btn-nav) {
  color: var(--accent-gold);
}

.btn-nav {
  background-color: var(--accent-gold);
  color: var(--primary-bg) !important;
  padding: 0.6rem 1.25rem;
  font-weight: 600;
}

.btn-nav:hover {
  background-color: var(--text-primary);
  transform: translateY(-2px);
}

/* Mobile Toggle */
.mobile-toggle {
  display: none;
  flex-direction: column;
  gap: 5px;
  background: transparent;
  border: none;
  padding: 0.5rem;
  cursor: pointer;
  z-index: 1001;
  flex-shrink: 0;
}

.mobile-toggle span {
  width: 24px;
  height: 2px;
  background-color: var(--text-primary);
  transition: all 0.3s ease;
  display: block;
}

.mobile-toggle.active span:nth-child(1) {
  transform: rotate(45deg) translate(5px, 5px);
}

.mobile-toggle.active span:nth-child(2) {
  opacity: 0;
  transform: translateX(-10px);
}

.mobile-toggle.active span:nth-child(3) {
  transform: rotate(-45deg) translate(5px, -5px);
}

/* Mobile Responsive */
@media (max-width: 968px) {
  .mobile-toggle {
    display: flex;
  }

  .nav-links {
    position: fixed;
    top: 0;
    right: -100%;
    height: 100vh;
    width: 75%;
    max-width: 280px;
    background-color: rgba(10, 10, 10, 0.98);
    flex-direction: column;
    justify-content: center;
    align-items: flex-start;
    gap: 1.5rem;
    transition: right 0.3s ease;
    box-shadow: -5px 0 30px rgba(0, 0, 0, 0.7);
    padding: 2rem;
    z-index: 1000;
    overflow-y: auto;
  }

  .nav-links.mobile-open {
    right: 0;
  }

  .nav-links a {
    font-size: 1rem;
    width: 100%;
    padding: 0.5rem 0;
    border-bottom: 1px solid var(--border-color);
  }

  .nav-links a:last-child {
    border-bottom: none;
  }

  .btn-nav {
    width: 100%;
    text-align: center;
    padding: 0.875rem 1.25rem;
    margin-top: 0.5rem;
  }
}

@media (max-width: 480px) {
  .navbar {
    padding: 1rem 0;
  }

  .navbar.scrolled {
    padding: 0.75rem 0;
  }

  .logo-icon {
    width: 30px;
    height: 30px;
  }

  .logo-main {
    font-size: 1rem;
  }

  .logo-sub {
    font-size: 0.55rem;
  }
}

@media (max-width: 375px) {
  .logo-icon {
    width: 28px;
    height: 28px;
  }

  .logo-main {
    font-size: 0.95rem;
  }
}
</style>
