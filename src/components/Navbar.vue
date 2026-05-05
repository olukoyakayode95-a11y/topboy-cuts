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
  padding: 1rem 0;
  background-color: rgba(10,10,10,0.97);
  transition: all 0.3s ease;
}

.navbar.scrolled {
  box-shadow: 0 2px 20px rgba(0,0,0,0.5);
}

.scroll-progress {
  position: absolute;
  bottom: 0;
  left: 0;
  height: 3px;
  background: #d4af37;
  transition: width 0.1s ease;
}

.nav-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.logo {
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  flex-shrink: 0;
}

.logo-icon {
  width: 30px;
  height: 30px;
  flex-shrink: 0;
}

.logo-icon svg { width: 100%; height: 100%; }

.logo-text { display: flex; flex-direction: column; line-height: 1; }

.logo-main {
  font-family: 'Playfair Display', serif;
  font-size: 1rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  color: #d4af37;
}

.logo-sub {
  font-size: 0.55rem;
  font-weight: 600;
  letter-spacing: 0.3em;
  color: #b0b0b0;
  text-transform: uppercase;
}

/* Mobile menu - hidden off screen by default */
.nav-links {
  position: fixed;
  top: 0;
  right: -100%;
  height: 100vh;
  width: 80%;
  max-width: 300px;
  background-color: #0a0a0a;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;
  gap: 0;
  transition: right 0.3s ease;
  box-shadow: -5px 0 30px rgba(0,0,0,0.8);
  padding: 5rem 2rem 2rem;
  z-index: 1000;
  display: flex;
  overflow-y: auto;
  visibility: hidden;
}

.nav-links.mobile-open {
  right: 0;
  visibility: visible;
}

.nav-links a {
  font-size: 1rem;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: #ffffff;
  text-decoration: none;
  padding: 1rem 0;
  width: 100%;
  border-bottom: 1px solid #2a2a2a;
  transition: color 0.3s ease;
}

.nav-links a:last-child { border-bottom: none; }
.nav-links a:hover, .nav-links a.router-link-active { color: #d4af37; }

.btn-nav {
  background-color: #d4af37 !important;
  color: #0a0a0a !important;
  padding: 0.875rem 1.5rem !important;
  font-weight: 700 !important;
  text-align: center;
  margin-top: 1rem;
  border-bottom: none !important;
}

.btn-nav:hover { background-color: #ffffff !important; }

/* Hamburger */
.mobile-toggle {
  display: flex;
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
  background-color: #ffffff;
  transition: all 0.3s ease;
  display: block;
}

.mobile-toggle.active span:nth-child(1) { transform: rotate(45deg) translate(5px, 5px); }
.mobile-toggle.active span:nth-child(2) { opacity: 0; }
.mobile-toggle.active span:nth-child(3) { transform: rotate(-45deg) translate(5px, -5px); }

/* Tablet and up */
@media (min-width: 969px) {
  .mobile-toggle { display: none; }

  .nav-links {
    position: static;
    height: auto;
    width: auto;
    max-width: none;
    background: transparent;
    flex-direction: row;
    justify-content: flex-end;
    align-items: center;
    gap: 2rem;
    padding: 0;
    box-shadow: none;
    overflow: visible;
  }

  .nav-links a {
    font-size: 0.875rem;
    padding: 0;
    width: auto;
    border-bottom: none;
    position: relative;
  }

  .nav-links a:not(.btn-nav)::after {
    content: '';
    position: absolute;
    bottom: -4px;
    left: 0;
    width: 0;
    height: 2px;
    background-color: #d4af37;
    transition: width 0.3s ease;
  }

  .nav-links a:not(.btn-nav):hover::after,
  .nav-links a.router-link-active:not(.btn-nav)::after { width: 100%; }

  .btn-nav {
    padding: 0.6rem 1.25rem !important;
    margin-top: 0;
  }

  .logo-icon { width: 36px; height: 36px; }
  .logo-main { font-size: 1.2rem; }
  .logo-sub { font-size: 0.6rem; }
}

@media (min-width: 1200px) {
  .navbar { padding: 1.5rem 0; }
  .navbar.scrolled { padding: 1rem 0; }
}
</style>
