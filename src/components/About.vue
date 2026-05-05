<script setup>
import { ref, onMounted } from 'vue'

const isVisible = ref(false)

onMounted(() => {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        isVisible.value = true
      }
    })
  }, { threshold: 0.2 })
  
  const section = document.getElementById('about')
  if (section) {
    observer.observe(section)
  }
})
</script>

<template>
  <section id="about" class="about section">
    <div class="container">
      <div class="about-content" :class="{ 'visible': isVisible }">
        <div class="about-text">
          <p class="section-label">OUR STORY</p>
          <h2>MORE THAN A BARBER, A CRAFTSMAN</h2>
          <div class="divider"></div>
          <p class="about-description">
            With years of experience shaping styles and teaching the next generation of barbers, 
            our team has built a reputation for precision, creativity, and excellence. 
            Each cut is a reflection of dedication to detail and artistry.
          </p>
          <p class="about-description">
            We believe that grooming is not just about looking good—it's about feeling confident, 
            empowered, and ready to take on the world. Our barbershop is a sanctuary where tradition 
            meets innovation, and every client leaves with more than just a haircut.
          </p>
          <div class="stats">
            <div class="stat-item">
              <h3 class="stat-number">15+</h3>
              <p class="stat-label">Years Experience</p>
            </div>
            <div class="stat-item">
              <h3 class="stat-number">5000+</h3>
              <p class="stat-label">Happy Clients</p>
            </div>
            <div class="stat-item">
              <h3 class="stat-number">100%</h3>
              <p class="stat-label">Satisfaction</p>
            </div>
          </div>
        </div>
        <div class="about-image">
          <div class="image-wrapper">
            <img 
              src="https://images.unsplash.com/photo-1622286342621-4bd786c2447c?w=800&q=80" 
              alt="Professional barber cutting hair"
              class="about-img"
            />
            <div class="image-border"></div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.about {
  background-color: var(--primary-bg);
  position: relative;
}

.about::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 1px;
  background: linear-gradient(90deg, transparent, var(--accent-gold), transparent);
}

.about-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: center;
  opacity: 0;
  transform: translateY(50px);
  transition: all 0.8s ease-out;
}

.about-content.visible {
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

.about-text h2 {
  font-size: clamp(2rem, 4vw, 3rem);
  margin-bottom: 1.5rem;
  line-height: 1.2;
}

.divider {
  width: 80px;
  height: 3px;
  background-color: var(--accent-gold);
  margin-bottom: 2rem;
}

.about-description {
  margin-bottom: 1.5rem;
  line-height: 1.8;
  color: var(--text-secondary);
}

.stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2rem;
  margin-top: 3rem;
  padding-top: 3rem;
  border-top: 1px solid var(--border-color);
}

.stat-item {
  text-align: center;
}

.stat-number {
  font-size: 2.5rem;
  font-weight: 700;
  color: var(--accent-gold);
  margin-bottom: 0.5rem;
}

.stat-label {
  font-size: 0.875rem;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--text-muted);
}

.about-image {
  position: relative;
}

.image-wrapper {
  position: relative;
  width: 100%;
  aspect-ratio: 3/4;
}

.about-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  filter: grayscale(20%);
  transition: all 0.4s ease;
}

.about-img:hover {
  filter: grayscale(0%);
  transform: scale(1.02);
}

.image-border {
  position: absolute;
  top: 20px;
  left: 20px;
  right: -20px;
  bottom: -20px;
  border: 2px solid var(--accent-gold);
  z-index: -1;
  transition: all 0.4s ease;
}

.image-wrapper:hover .image-border {
  top: 10px;
  left: 10px;
  right: -10px;
  bottom: -10px;
}

@keyframes shimmer {
  0% {
    transform: translateX(-100%) translateY(-100%);
  }
  100% {
    transform: translateX(100%) translateY(100%);
  }
}

@media (max-width: 968px) {
  .about-content {
    grid-template-columns: 1fr;
    gap: 3rem;
  }
  .stats {
    grid-template-columns: repeat(3, 1fr);
    gap: 1.5rem;
  }
  .stat-number {
    font-size: 2rem;
  }
  .image-border {
    display: none;
  }
}

@media (max-width: 640px) {
  .stats {
    gap: 1rem;
  }
  .stat-number {
    font-size: 1.75rem;
  }
}

@media (max-width: 480px) {
  .stats {
    grid-template-columns: repeat(3, 1fr);
    gap: 0.75rem;
  }
  .stat-number {
    font-size: 1.5rem;
  }
  .stat-label {
    font-size: 0.75rem;
  }
}

@media (max-width: 375px) {
  .stats {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
  .stat-item {
    display: flex;
    align-items: center;
    gap: 1rem;
    text-align: left;
  }
  .stat-number {
    font-size: 1.75rem;
    margin-bottom: 0;
  }
}

@media (max-width: 320px) {
  .about-text h2 {
    font-size: 1.5rem;
  }
}
</style>
