<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const isVisible = ref(false)

const pricingPlans = [
  {
    name: 'Basic',
    price: '$35',
    period: 'per visit',
    description: 'Perfect for regular maintenance',
    features: [
      'Classic Haircut',
      'Wash & Style',
      'Basic Consultation',
      'Hot Towel Service'
    ],
    popular: false
  },
  {
    name: 'Premium',
    price: '$65',
    period: 'per visit',
    description: 'Our most popular package',
    features: [
      'Premium Haircut',
      'Beard Trim & Shape',
      'Wash & Style',
      'Hot Towel Treatment',
      'Scalp Massage',
      'Premium Products'
    ],
    popular: true
  },
  {
    name: 'VIP',
    price: '$95',
    period: 'per visit',
    description: 'The ultimate grooming experience',
    features: [
      'Signature Haircut',
      'Full Beard Service',
      'Luxury Wash & Style',
      'Extended Hot Towel',
      'Deep Scalp Massage',
      'Premium Products',
      'Complimentary Drink',
      'Priority Booking'
    ],
    popular: false
  }
]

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
  
  const section = document.getElementById('pricing')
  if (section) {
    observer.observe(section)
  }
})
</script>

<template>
  <section id="pricing" class="pricing section">
    <div class="container">
      <div class="section-header" :class="{ 'visible': isVisible }">
        <p class="section-label">PRICING</p>
        <h2 class="section-title">Choose Your Package</h2>
        <div class="divider"></div>
        <p class="section-subtitle">
          Transparent pricing with no hidden fees. Choose the package that fits your style and budget.
        </p>
      </div>
      
      <div class="pricing-grid">
        <div 
          v-for="(plan, index) in pricingPlans" 
          :key="index"
          class="pricing-card"
          :class="{ 'popular': plan.popular, 'visible': isVisible }"
          :style="{ transitionDelay: `${index * 0.15}s` }"
        >
          <div v-if="plan.popular" class="popular-badge">Most Popular</div>
          
          <h3 class="plan-name">{{ plan.name }}</h3>
          <div class="plan-price">
            <span class="price">{{ plan.price }}</span>
            <span class="period">{{ plan.period }}</span>
          </div>
          <p class="plan-description">{{ plan.description }}</p>
          
          <ul class="features-list">
            <li v-for="(feature, idx) in plan.features" :key="idx">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="20 6 9 17 4 12"/>
              </svg>
              {{ feature }}
            </li>
          </ul>
          
          <button 
            class="btn-pricing" 
            :class="{ 'btn-popular': plan.popular }"
            @click="scrollToBooking"
          >
            Book Now
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.pricing {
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

.pricing-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  max-width: 1200px;
  margin: 0 auto;
}

.pricing-card {
  background-color: var(--primary-bg);
  border: 2px solid var(--border-color);
  padding: 3rem 2rem;
  text-align: center;
  position: relative;
  transition: all 0.4s ease;
  opacity: 0;
  transform: translateY(30px);
}

.pricing-card.visible {
  opacity: 1;
  transform: translateY(0);
}

.pricing-card.popular {
  border-color: var(--accent-gold);
  transform: scale(1.05);
  box-shadow: 0 20px 60px rgba(212, 175, 55, 0.2);
}

.pricing-card:hover {
  transform: translateY(-10px);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
}

.pricing-card.popular:hover {
  transform: scale(1.05) translateY(-10px);
}

.popular-badge {
  position: absolute;
  top: -15px;
  left: 50%;
  transform: translateX(-50%);
  background-color: var(--accent-gold);
  color: var(--primary-bg);
  padding: 0.5rem 1.5rem;
  font-size: 0.875rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.plan-name {
  font-size: 1.75rem;
  margin-bottom: 1rem;
  color: var(--text-primary);
}

.plan-price {
  margin-bottom: 1rem;
}

.price {
  font-size: 3.5rem;
  font-weight: 700;
  color: var(--accent-gold);
  font-family: 'Playfair Display', serif;
}

.period {
  display: block;
  font-size: 0.875rem;
  color: var(--text-muted);
  margin-top: 0.5rem;
}

.plan-description {
  color: var(--text-secondary);
  margin-bottom: 2rem;
  font-size: 1rem;
}

.features-list {
  list-style: none;
  padding: 0;
  margin: 0 0 2rem;
  text-align: left;
}

.features-list li {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 0.75rem 0;
  color: var(--text-secondary);
  border-bottom: 1px solid var(--border-color);
}

.features-list li:last-child {
  border-bottom: none;
}

.features-list svg {
  width: 20px;
  height: 20px;
  color: var(--accent-gold);
  flex-shrink: 0;
}

.btn-pricing {
  width: 100%;
  background-color: transparent;
  color: var(--accent-gold);
  border: 2px solid var(--accent-gold);
  padding: 1rem 2rem;
  font-size: 1rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  cursor: pointer;
  transition: all 0.3s ease;
}

.btn-pricing:hover {
  background-color: var(--accent-gold);
  color: var(--primary-bg);
  transform: translateY(-2px);
}

.btn-popular {
  background-color: var(--accent-gold);
  color: var(--primary-bg);
}

.btn-popular:hover {
  background-color: var(--text-primary);
}

@media (max-width: 968px) {
  .pricing-grid {
    grid-template-columns: 1fr;
    max-width: 500px;
  }
  .pricing-card.popular {
    transform: scale(1);
  }
  .pricing-card.popular:hover {
    transform: translateY(-10px);
  }
}

@media (max-width: 640px) {
  .pricing-grid {
    max-width: 100%;
  }
  .pricing-card {
    padding: 2.5rem 1.5rem;
  }
  .price {
    font-size: 3rem;
  }
}

@media (max-width: 480px) {
  .pricing-card {
    padding: 2rem 1.25rem;
  }
  .price {
    font-size: 2.5rem;
  }
  .plan-name {
    font-size: 1.5rem;
  }
  .popular-badge {
    font-size: 0.75rem;
    padding: 0.4rem 1rem;
  }
}

@media (max-width: 375px) {
  .pricing-card {
    padding: 1.75rem 1rem;
  }
  .price {
    font-size: 2.25rem;
  }
  .features-list li {
    font-size: 0.875rem;
    padding: 0.5rem 0;
  }
}

@media (max-width: 320px) {
  .pricing-card {
    padding: 1.5rem 0.875rem;
  }
  .price {
    font-size: 2rem;
  }
}
</style>
