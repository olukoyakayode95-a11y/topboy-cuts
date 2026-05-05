<script setup>
import { ref, onMounted } from 'vue'

const isVisible = ref(false)
const activeIndex = ref(null)

const faqs = [
  {
    question: 'Do I need an appointment or do you accept walk-ins?',
    answer: 'We accept both appointments and walk-ins. However, we highly recommend booking an appointment to guarantee your preferred time slot and barber.'
  },
  {
    question: 'What payment methods do you accept?',
    answer: 'We accept cash, all major credit cards (Visa, Mastercard, American Express), debit cards, and mobile payments including Apple Pay and Google Pay.'
  },
  {
    question: 'How long does a typical haircut take?',
    answer: 'A standard haircut typically takes 30-45 minutes. Premium services with beard trim and styling may take 60-90 minutes. We never rush our work to ensure you get the best results.'
  },
  {
    question: 'What is your cancellation policy?',
    answer: 'We request at least 24 hours notice for cancellations. This allows us to offer the slot to other clients. Late cancellations or no-shows may result in a cancellation fee.'
  },
  {
    question: 'Do you offer services for children?',
    answer: 'Yes! We offer haircuts for children of all ages. Our barbers are experienced in working with kids and creating a comfortable, fun experience for them.'
  },
  {
    question: 'What should I bring to my appointment?',
    answer: 'Just bring yourself! If you have reference photos of styles you like, feel free to bring those. We provide all necessary tools, products, and amenities.'
  },
  {
    question: 'Do you sell hair products?',
    answer: 'Yes, we carry a curated selection of premium grooming products including pomades, waxes, beard oils, and styling products that we use in our services.'
  },
  {
    question: 'Can I request a specific barber?',
    answer: 'Absolutely! When booking your appointment, you can request your preferred barber. We recommend booking in advance as our barbers\' schedules fill up quickly.'
  }
]

const toggleFAQ = (index) => {
  activeIndex.value = activeIndex.value === index ? null : index
}

onMounted(() => {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        isVisible.value = true
      }
    })
  }, { threshold: 0.1 })
  
  const section = document.getElementById('faq')
  if (section) {
    observer.observe(section)
  }
})
</script>

<template>
  <section id="faq" class="faq section">
    <div class="container">
      <div class="section-header" :class="{ 'visible': isVisible }">
        <p class="section-label">FAQ</p>
        <h2 class="section-title">Frequently Asked Questions</h2>
        <div class="divider"></div>
        <p class="section-subtitle">
          Got questions? We've got answers. Find everything you need to know about our services, 
          booking process, and policies.
        </p>
      </div>
      
      <div class="faq-list">
        <div 
          v-for="(faq, index) in faqs" 
          :key="index"
          class="faq-item"
          :class="{ 'active': activeIndex === index, 'visible': isVisible }"
          :style="{ transitionDelay: `${index * 0.05}s` }"
        >
          <button class="faq-question" @click="toggleFAQ(index)">
            <span>{{ faq.question }}</span>
            <svg 
              class="faq-icon" 
              :class="{ 'rotated': activeIndex === index }"
              xmlns="http://www.w3.org/2000/svg" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              stroke-width="2"
            >
              <polyline points="6 9 12 15 18 9"/>
            </svg>
          </button>
          <transition name="slide">
            <div v-if="activeIndex === index" class="faq-answer">
              <p>{{ faq.answer }}</p>
            </div>
          </transition>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.faq {
  background-color: var(--primary-bg);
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

.faq-list {
  max-width: 900px;
  margin: 0 auto;
}

.faq-item {
  background-color: var(--secondary-bg);
  border: 1px solid var(--border-color);
  margin-bottom: 1rem;
  transition: all 0.3s ease;
  opacity: 0;
  transform: translateY(20px);
}

.faq-item.visible {
  opacity: 1;
  transform: translateY(0);
}

.faq-item.active {
  border-color: var(--accent-gold);
}

.faq-question {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.5rem 2rem;
  background: transparent;
  border: none;
  color: var(--text-primary);
  font-size: 1.125rem;
  font-weight: 600;
  text-align: left;
  cursor: pointer;
  transition: all 0.3s ease;
}

.faq-question:hover {
  color: var(--accent-gold);
}

.faq-icon {
  width: 24px;
  height: 24px;
  color: var(--accent-gold);
  transition: transform 0.3s ease;
  flex-shrink: 0;
  margin-left: 1rem;
}

.faq-icon.rotated {
  transform: rotate(180deg);
}

.faq-answer {
  padding: 0 2rem 1.5rem;
  overflow: hidden;
}

.faq-answer p {
  color: var(--text-secondary);
  line-height: 1.8;
  margin: 0;
}

.slide-enter-active,
.slide-leave-active {
  transition: all 0.3s ease;
}

.slide-enter-from {
  opacity: 0;
  transform: translateY(-10px);
}

.slide-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}

@media (max-width: 768px) {
  .faq-question {
    padding: 1.25rem 1.5rem;
    font-size: 1rem;
  }
  .faq-answer {
    padding: 0 1.5rem 1.25rem;
  }
}

@media (max-width: 480px) {
  .faq-question {
    padding: 1rem 1.25rem;
    font-size: 0.9rem;
    gap: 0.5rem;
  }
  .faq-answer {
    padding: 0 1.25rem 1rem;
  }
  .faq-icon {
    width: 20px;
    height: 20px;
    flex-shrink: 0;
  }
}

@media (max-width: 375px) {
  .faq-question {
    padding: 0.875rem 1rem;
    font-size: 0.85rem;
  }
  .faq-answer {
    padding: 0 1rem 0.875rem;
  }
}

@media (max-width: 320px) {
  .faq-question {
    font-size: 0.8rem;
  }
}
</style>
