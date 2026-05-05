<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const isVisible = ref(false)
const showTooltip = ref(false)
const showPopup = ref(false)

const handleScroll = () => {
  isVisible.value = window.scrollY > 300
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
  // Show tooltip after 3 seconds
  setTimeout(() => {
    showTooltip.value = true
    setTimeout(() => {
      showTooltip.value = false
    }, 4000)
  }, 3000)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})

const openWhatsApp = () => {
  const message = encodeURIComponent("Hi TopBoy Cuts! I'd like to book an appointment. 💈")
  window.open(`https://wa.me/2348085215005?text=${message}`, '_blank')
}
</script>

<template>
  <div class="whatsapp-wrapper">

    <!-- Tooltip -->
    <transition name="tooltip-fade">
      <div v-if="showTooltip && !showPopup" class="whatsapp-tooltip">
        Chat with us on WhatsApp!
        <div class="tooltip-arrow"></div>
      </div>
    </transition>

    <!-- Popup Card -->
    <transition name="popup-slide">
      <div v-if="showPopup" class="whatsapp-popup">
        <div class="popup-header">
          <div class="popup-avatar">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
              <circle cx="6" cy="6" r="3"/>
              <circle cx="6" cy="18" r="3"/>
              <line x1="20" y1="4" x2="8.12" y2="15.88"/>
              <line x1="14.47" y1="14.48" x2="20" y2="20"/>
              <line x1="8.12" y1="8.12" x2="12" y2="12"/>
            </svg>
          </div>
          <div class="popup-info">
            <h4>TopBoy Cuts</h4>
            <span class="online-status">
              <span class="online-dot"></span>
              Online
            </span>
          </div>
          <button class="popup-close" @click="showPopup = false">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="18" y1="6" x2="6" y2="18"/>
              <line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>

        <div class="popup-body">
          <div class="chat-bubble">
            <p>👋 Hey there! Welcome to <strong>TopBoy Cuts</strong>.</p>
            <p>How can we help you today? Book an appointment, ask about our services, or just say hi!</p>
            <span class="chat-time">Just now</span>
          </div>
        </div>

        <div class="popup-footer">
          <button class="btn-whatsapp-chat" @click="openWhatsApp">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            Start Chat on WhatsApp
          </button>
        </div>
      </div>
    </transition>

    <!-- Main Float Button -->
    <transition name="bounce-in">
      <button
        class="whatsapp-float"
        @click="showPopup = !showPopup"
        aria-label="Chat on WhatsApp"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
        <span class="pulse-ring"></span>
      </button>
    </transition>

  </div>
</template>

<style scoped>
.whatsapp-wrapper {
  position: fixed;
  bottom: 5rem;
  right: 2rem;
  z-index: 9997;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 1rem;
}

/* Main Button */
.whatsapp-float {
  width: 60px;
  height: 60px;
  background-color: #25D366;
  border: none;
  border-radius: 50%;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 20px rgba(37, 211, 102, 0.4);
  transition: all 0.3s ease;
  position: relative;
}

.whatsapp-float svg {
  width: 32px;
  height: 32px;
  color: white;
  position: relative;
  z-index: 1;
}

.whatsapp-float:hover {
  transform: scale(1.1);
  box-shadow: 0 6px 30px rgba(37, 211, 102, 0.6);
}

/* Pulse ring */
.pulse-ring {
  position: absolute;
  width: 100%;
  height: 100%;
  border-radius: 50%;
  background-color: #25D366;
  opacity: 0.4;
  animation: pulse 2s ease-out infinite;
}

@keyframes pulse {
  0% { transform: scale(1); opacity: 0.4; }
  100% { transform: scale(1.8); opacity: 0; }
}

/* Tooltip */
.whatsapp-tooltip {
  background-color: var(--secondary-bg);
  color: var(--text-primary);
  padding: 0.6rem 1rem;
  border-radius: 0.5rem;
  font-size: 0.85rem;
  font-weight: 500;
  white-space: nowrap;
  border: 1px solid var(--border-color);
  box-shadow: 0 4px 15px rgba(0,0,0,0.3);
  position: relative;
}

.tooltip-arrow {
  position: absolute;
  right: -6px;
  top: 50%;
  transform: translateY(-50%);
  width: 0;
  height: 0;
  border-top: 6px solid transparent;
  border-bottom: 6px solid transparent;
  border-left: 6px solid var(--border-color);
}

/* Popup Card */
.whatsapp-popup {
  width: 320px;
  background-color: var(--secondary-bg);
  border: 1px solid var(--border-color);
  border-radius: 1rem;
  overflow: hidden;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.4);
}

.popup-header {
  background-color: #075E54;
  padding: 1rem 1.25rem;
  display: flex;
  align-items: center;
  gap: 1rem;
}

.popup-avatar {
  width: 45px;
  height: 45px;
  background-color: rgba(255,255,255,0.2);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.popup-avatar svg {
  width: 24px;
  height: 24px;
  color: white;
}

.popup-info {
  flex: 1;
}

.popup-info h4 {
  color: white;
  font-size: 1rem;
  margin: 0 0 0.2rem;
  font-family: 'Inter', sans-serif;
}

.online-status {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.8rem;
  color: rgba(255,255,255,0.8);
}

.online-dot {
  width: 8px;
  height: 8px;
  background-color: #25D366;
  border-radius: 50%;
  animation: blink 1.5s infinite;
}

@keyframes blink {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.3; }
}

.popup-close {
  background: transparent;
  border: none;
  cursor: pointer;
  padding: 0.25rem;
  color: rgba(255,255,255,0.7);
  transition: color 0.3s ease;
}

.popup-close:hover {
  color: white;
}

.popup-close svg {
  width: 20px;
  height: 20px;
}

.popup-body {
  padding: 1.25rem;
  background-color: #ECE5DD;
}

.chat-bubble {
  background-color: white;
  padding: 0.875rem 1rem;
  border-radius: 0 0.75rem 0.75rem 0.75rem;
  box-shadow: 0 1px 3px rgba(0,0,0,0.1);
  max-width: 90%;
}

.chat-bubble p {
  color: #303030;
  font-size: 0.9rem;
  line-height: 1.5;
  margin: 0 0 0.4rem;
}

.chat-bubble p:last-of-type {
  margin-bottom: 0.5rem;
}

.chat-time {
  font-size: 0.7rem;
  color: #999;
  display: block;
  text-align: right;
}

.popup-footer {
  padding: 1rem 1.25rem;
}

.btn-whatsapp-chat {
  width: 100%;
  background-color: #25D366;
  color: white;
  border: none;
  padding: 0.875rem;
  border-radius: 0.5rem;
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  transition: all 0.3s ease;
}

.btn-whatsapp-chat svg {
  width: 20px;
  height: 20px;
}

.btn-whatsapp-chat:hover {
  background-color: #128C7E;
  transform: translateY(-2px);
}

/* Animations */
.bounce-in-enter-active {
  animation: bounceIn 0.5s ease;
}

@keyframes bounceIn {
  0% { transform: scale(0); opacity: 0; }
  60% { transform: scale(1.1); }
  100% { transform: scale(1); opacity: 1; }
}

.tooltip-fade-enter-active,
.tooltip-fade-leave-active {
  transition: all 0.3s ease;
}

.tooltip-fade-enter-from,
.tooltip-fade-leave-to {
  opacity: 0;
  transform: translateX(10px);
}

.popup-slide-enter-active,
.popup-slide-leave-active {
  transition: all 0.3s ease;
}

.popup-slide-enter-from,
.popup-slide-leave-to {
  opacity: 0;
  transform: translateY(20px) scale(0.95);
}

@media (max-width: 480px) {
  .whatsapp-wrapper {
    bottom: 5rem;
    right: 1rem;
  }

  .whatsapp-popup {
    width: 280px;
  }
}
</style>
