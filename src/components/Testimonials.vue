<script setup>
import { ref, onMounted } from 'vue'

const isVisible = ref(false)
const activeTestimonial = ref(0)

const testimonials = [
  {
    name: 'Marcus Johnson',
    role: 'Master Barber — 15 Years Experience',
    image: '/images/team/marcus-johnson.jpg',
    rating: 5,
    text: 'Every client that sits in my chair gets my full attention and dedication. At TopBoy Cuts, we don\'t just cut hair — we craft confidence. I take pride in every fade, every line-up, and every beard sculpt I deliver.'
  },
  {
    name: 'James Wilson',
    role: 'Barber & Grooming Specialist — 8 Years Experience',
    image: '/images/team/james-wilson.jpg',
    rating: 5,
    text: 'Hot towel shaves and luxury grooming are my passion. I believe every man deserves to feel like royalty in the barber\'s chair. TopBoy Cuts is where precision meets relaxation — come experience it yourself.'
  },
  {
    name: 'Alex Thompson',
    role: 'Style Consultant — 12 Years Experience',
    image: '/images/team/alex-thompson.jpg',
    rating: 5,
    text: 'Finding the right style for each client is what drives me. I listen, I consult, and I deliver. Whether you want a bold new look or a classic clean cut, I\'ll make sure you walk out looking and feeling your best.'
  }
]

const nextTestimonial = () => {
  activeTestimonial.value = (activeTestimonial.value + 1) % testimonials.length
}

const prevTestimonial = () => {
  activeTestimonial.value = activeTestimonial.value === 0 ? testimonials.length - 1 : activeTestimonial.value - 1
}

const setTestimonial = (index) => {
  activeTestimonial.value = index
}

onMounted(() => {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        isVisible.value = true
      }
    })
  }, { threshold: 0.1 })
  
  const section = document.getElementById('testimonials')
  if (section) {
    observer.observe(section)
  }
  
  // Auto-rotate testimonials
  setInterval(() => {
    nextTestimonial()
  }, 5000)
})
</script>

<template>
  <section id="testimonials" class="testimonials section">
    <div class="container">
      <div class="section-header" :class="{ 'visible': isVisible }">
        <p class="section-label">WORDS FROM OUR BARBERS</p>
        <h2 class="section-title">Meet The Voices Behind The Cuts</h2>
        <div class="divider"></div>
        <p class="section-subtitle">
          Our barbers are more than just craftsmen — they are passionate about their work and dedicated to making every client feel their best.
        </p>
      </div>
      
      <div class="testimonials-slider" :class="{ 'visible': isVisible }">
        <button class="slider-btn prev" @click="prevTestimonial" aria-label="Previous testimonial">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="15 18 9 12 15 6"/>
          </svg>
        </button>
        
        <div class="testimonial-container">
          <transition name="fade" mode="out-in">
            <div :key="activeTestimonial" class="testimonial-card">
              <div class="quote-icon">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M6 17h3l2-4V7H5v6h3zm8 0h3l2-4V7h-6v6h3z"/>
                </svg>
              </div>
              
              <div class="stars">
                <svg v-for="i in testimonials[activeTestimonial].rating" :key="i" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                </svg>
              </div>
              
              <p class="testimonial-text">{{ testimonials[activeTestimonial].text }}</p>
              
              <div class="testimonial-author">
                <img :src="testimonials[activeTestimonial].image" :alt="testimonials[activeTestimonial].name" class="author-image" />
                <div class="author-info">
                  <h4>{{ testimonials[activeTestimonial].name }}</h4>
                  <p>{{ testimonials[activeTestimonial].role }}</p>
                </div>
              </div>
            </div>
          </transition>
        </div>
        
        <button class="slider-btn next" @click="nextTestimonial" aria-label="Next testimonial">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="9 18 15 12 9 6"/>
          </svg>
        </button>
      </div>
      
      <div class="testimonial-dots">
        <button 
          v-for="(testimonial, index) in testimonials" 
          :key="index"
          class="dot"
          :class="{ 'active': index === activeTestimonial }"
          @click="setTestimonial(index)"
          :aria-label="`Go to testimonial ${index + 1}`"
        ></button>
      </div>
    </div>
  </section>
</template>

<style scoped>
.testimonials {
  background-color: var(--primary-bg);
  position: relative;
  overflow: hidden;
}

.testimonials::before {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 600px;
  height: 600px;
  background: radial-gradient(circle, rgba(212, 175, 55, 0.05) 0%, transparent 70%);
  pointer-events: none;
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

.testimonials-slider {
  position: relative;
  max-width: 900px;
  margin: 0 auto;
  opacity: 0;
  transform: translateY(30px);
  transition: all 0.8s ease-out 0.2s;
}

.testimonials-slider.visible {
  opacity: 1;
  transform: translateY(0);
}

.testimonial-container {
  padding: 0 80px;
}

.testimonial-card {
  background-color: var(--secondary-bg);
  padding: 4rem 3rem;
  border: 1px solid var(--border-color);
  text-align: center;
  position: relative;
}

.quote-icon {
  width: 60px;
  height: 60px;
  margin: 0 auto 2rem;
  color: var(--accent-gold);
  opacity: 0.3;
}

.quote-icon svg {
  width: 100%;
  height: 100%;
}

.stars {
  display: flex;
  gap: 0.5rem;
  justify-content: center;
  margin-bottom: 2rem;
}

.stars svg {
  width: 20px;
  height: 20px;
  color: var(--accent-gold);
}

.testimonial-text {
  font-size: 1.25rem;
  line-height: 1.8;
  color: var(--text-secondary);
  margin-bottom: 2.5rem;
  font-style: italic;
}

.testimonial-author {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1.5rem;
}

.author-image {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  object-fit: cover;
  border: 2px solid var(--accent-gold);
}

.author-info {
  text-align: left;
}

.author-info h4 {
  font-size: 1.125rem;
  color: var(--text-primary);
  margin-bottom: 0.25rem;
}

.author-info p {
  font-size: 0.875rem;
  color: var(--text-muted);
}

.slider-btn {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 50px;
  height: 50px;
  background-color: var(--secondary-bg);
  border: 1px solid var(--border-color);
  color: var(--accent-gold);
  cursor: pointer;
  transition: all 0.3s ease;
  z-index: 10;
}

.slider-btn:hover {
  background-color: var(--accent-gold);
  border-color: var(--accent-gold);
  color: var(--primary-bg);
  transform: translateY(-50%) scale(1.1);
}

.slider-btn svg {
  width: 24px;
  height: 24px;
}

.slider-btn.prev {
  left: 0;
}

.slider-btn.next {
  right: 0;
}

.testimonial-dots {
  display: flex;
  gap: 1rem;
  justify-content: center;
  margin-top: 3rem;
}

.dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background-color: var(--border-color);
  border: none;
  cursor: pointer;
  transition: all 0.3s ease;
}

.dot.active {
  background-color: var(--accent-gold);
  transform: scale(1.3);
}

.dot:hover {
  background-color: var(--accent-gold);
}

.fade-enter-active,
.fade-leave-active {
  transition: all 0.5s ease;
}

.fade-enter-from {
  opacity: 0;
  transform: translateX(30px);
}

.fade-leave-to {
  opacity: 0;
  transform: translateX(-30px);
}

@media (max-width: 768px) {
  .testimonial-container {
    padding: 0 50px;
  }
  .testimonial-card {
    padding: 2.5rem 1.5rem;
  }
  .slider-btn {
    width: 38px;
    height: 38px;
  }
  .slider-btn svg {
    width: 18px;
    height: 18px;
  }
  .testimonial-text {
    font-size: 1rem;
  }
}

@media (max-width: 480px) {
  .testimonial-container {
    padding: 0 40px;
  }
  .testimonial-card {
    padding: 2rem 1rem;
  }
  .testimonial-author {
    flex-direction: column;
    text-align: center;
  }
  .author-info {
    text-align: center;
  }
  .slider-btn {
    width: 32px;
    height: 32px;
  }
  .testimonial-text {
    font-size: 0.95rem;
  }
}

@media (max-width: 375px) {
  .testimonial-container {
    padding: 0 36px;
  }
  .testimonial-card {
    padding: 1.5rem 0.75rem;
  }
  .slider-btn {
    width: 28px;
    height: 28px;
  }
  .slider-btn svg {
    width: 14px;
    height: 14px;
  }
}

@media (max-width: 320px) {
  .testimonial-container {
    padding: 0 30px;
  }
  .section-header {
    margin-bottom: 2rem;
  }
}
</style>
