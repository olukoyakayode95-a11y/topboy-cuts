<script setup>
import { ref, onMounted } from 'vue'
import Navbar from './components/Navbar.vue'
import Footer from './components/Footer.vue'
import BackToTop from './components/BackToTop.vue'
import LoadingScreen from './components/LoadingScreen.vue'
import CookieNotice from './components/CookieNotice.vue'
import WhatsAppButton from './components/WhatsAppButton.vue'

const isLoaded = ref(false)
const showLoader = ref(true)

const onLoadingDone = () => {
  showLoader.value = false
  setTimeout(() => {
    isLoaded.value = true
  }, 100)
}
</script>

<template>
  <div>
    <LoadingScreen v-if="showLoader" @done="onLoadingDone" />
    <div class="app" :class="{ 'loaded': isLoaded }">
      <Navbar />
      <router-view v-slot="{ Component }">
        <transition name="page" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
      <Footer />
      <BackToTop />
      <CookieNotice />
      <WhatsAppButton />
    </div>
  </div>
</template>

<style>
.app {
  opacity: 0;
  transition: opacity 0.6s ease-in;
}

.app.loaded {
  opacity: 1;
}

/* Page transition animations */
.page-enter-active,
.page-leave-active {
  transition: all 0.4s ease;
}

.page-enter-from {
  opacity: 0;
  transform: translateY(20px);
}

.page-leave-to {
  opacity: 0;
  transform: translateY(-20px);
}
</style>
