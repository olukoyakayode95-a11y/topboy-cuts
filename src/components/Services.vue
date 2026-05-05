<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const isVisible = ref(false)

const services = [
  {
    icon: 'scissors',
    title: 'Classic Haircut',
    description: 'Traditional cuts with modern precision. Tailored to your style and face shape.',
    price: '$35'
  },
  {
    icon: 'razor',
    title: 'Beard Trim & Shave',
    description: 'Hot towel treatment, precise trimming, and smooth shaves for the perfect look.',
    price: '$25'
  },
  {
    icon: 'combo',
    title: 'Hair & Beard Combo',
    description: 'Complete grooming package combining haircut and beard styling.',
    price: '$55'
  },
  {
    icon: 'color',
    title: 'Hair Coloring',
    description: 'Professional coloring services to enhance or transform your look.',
    price: '$45'
  },
  {
    icon: 'luxury',
    title: 'Luxury Treatment',
    description: 'Premium grooming experience with scalp massage and premium products.',
    price: '$75'
  },
  {
    icon: 'special',
    title: 'Special Occasion',
    description: 'Complete styling for weddings, events, and important occasions.',
    price: '$85'
  }
]

const getIcon = (iconName) => {
  const icons = {
    scissors: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><line x1="20" y1="4" x2="8.12" y2="15.88"/><line x1="14.47" y1="14.48" x2="20" y2="20"/><line x1="8.12" y1="8.12" x2="12" y2="12"/></svg>',
    razor: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"/><path d="M12 15v6"/></svg>',
    combo: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>',
    color: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>',
    luxury: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
    special: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/></svg>'
  }
  return icons[iconName] || icons.scissors
}

const scrollToBooking = () => {
  router.push('/booking')
}

onMounted(() => {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        isVisible.value = true
      }
    })
  }, { threshold: 0.1 })
  
  const section = document.getElementById('services')
  if (section) {
    observer.observe(section)
  }
})
</script>

<template>
  <section id="services" class="services section">
    <div class="container">
      <div class="section-header" :class="{ 'visible': isVisible }">
        <p class="section-label">WHAT WE OFFER</p>
        <h2 class="section-title">Our Services</h2>
        <div class="divider"></div>
        <p class="section-subtitle">
          At TopBoy Cuts, grooming is an art. We offer everything from classic cuts and beard trims 
          to coloring and luxury treatments — ensuring every client enjoys a complete and elevated experience.
        </p>
      </div>
      
      <div class="services-grid">
        <div 
          v-for="(service, index) in services" 
          :key="index"
          class="service-card"
          :class="{ 'visible': isVisible }"
          :style="{ transitionDelay: `${index * 0.1}s` }"
        >
          <div class="service-icon" v-html="getIcon(service.icon)"></div>
          <h3 class="service-title">{{ service.title }}</h3>
          <p class="service-description">{{ service.description }}</p>
          <div class="service-price">{{ service.price }}</div>
          <button class="btn-service" @click="scrollToBooking">Book Now</button>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.services {
  background-color: var(--secondary-bg);
  position: relative;
}

.section-header {
  text-align: center;
  margin-bottom: 4rem;
  opacity: 0;
  transform: translateY(30px);
  transition: all 0.8s ease-out;
}

.section-header.visible {
  opacity: 1;
  transform: translateY(0);
}

.section-label {
  font-size: 0.875rem;
  font-weight: 600;
  letter-spacing: 0.2em;
  color: var(--accent-gold);
  margin-bottom: 1rem;
  text-transform: uppercase;
}

.section-title {
  font-size: clamp(2rem, 4vw, 3rem);
  margin-bottom: 1.5rem;
}

.divider {
  width: 80px;
  height: 3px;
  background-color: var(--accent-gold);
  margin: 0 auto 2rem;
}

.section-subtitle {
  max-width: 800px;
  margin: 0 auto;
  line-height: 1.8;
  color: var(--text-secondary);
}

.services-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 2rem;
}

.service-card {
  background-color: var(--primary-bg);
  padding: 3rem 2rem;
  border: 1px solid var(--border-color);
  text-align: center;
  transition: all 0.4s ease;
  position: relative;
  overflow: hidden;
  opacity: 0;
  transform: translateY(30px);
}

.service-card.visible {
  opacity: 1;
  transform: translateY(0);
}

.service-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(212, 175, 55, 0.1), transparent);
  transition: left 0.6s ease;
}

.service-card:hover::before {
  left: 100%;
}

.service-card:hover {
  border-color: var(--accent-gold);
  transform: translateY(-10px);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
}

.service-icon {
  width: 60px;
  height: 60px;
  margin: 0 auto 1.5rem;
  color: var(--accent-gold);
  transition: all 0.4s ease;
  position: relative;
}

.service-icon svg {
  width: 100%;
  height: 100%;
  stroke-width: 1.5;
}

.service-card:hover .service-icon {
  transform: scale(1.2) rotate(5deg);
  color: var(--text-primary);
}

.service-title {
  font-size: 1.5rem;
  margin-bottom: 1rem;
  color: var(--text-primary);
}

.service-description {
  color: var(--text-secondary);
  margin-bottom: 1.5rem;
  line-height: 1.6;
}

.service-price {
  font-size: 1.75rem;
  font-weight: 700;
  color: var(--accent-gold);
  font-family: 'Playfair Display', serif;
  margin-bottom: 1.5rem;
}

.btn-service {
  background-color: transparent;
  color: var(--accent-gold);
  border: 2px solid var(--accent-gold);
  padding: 0.75rem 2rem;
  font-size: 0.875rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  cursor: pointer;
  transition: all 0.3s ease;
  opacity: 0;
  transform: translateY(10px);
}

.service-card.visible .btn-service {
  opacity: 1;
  transform: translateY(0);
  transition-delay: 0.3s;
}

.btn-service:hover {
  background-color: var(--accent-gold);
  color: var(--primary-bg);
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(212, 175, 55, 0.3);
}

@media (max-width: 768px) {
  .services-grid {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
  .service-card {
    padding: 2rem 1.5rem;
  }
}

@media (max-width: 480px) {
  .services-grid {
    gap: 1rem;
  }
  .service-card {
    padding: 1.75rem 1.25rem;
  }
  .service-title {
    font-size: 1.25rem;
  }
  .service-price {
    font-size: 1.5rem;
  }
  .btn-service {
    width: 100%;
  }
}

@media (max-width: 375px) {
  .service-card {
    padding: 1.5rem 1rem;
  }
  .section-header {
    margin-bottom: 2rem;
  }
}

@media (max-width: 320px) {
  .service-icon {
    width: 48px;
    height: 48px;
  }
}
</style>
