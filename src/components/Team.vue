<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const isVisible = ref(false)

const team = [
  {
    name: 'Marcus Johnson',
    slug: 'marcus-johnson',
    role: 'Master Barber',
    experience: '12 Years',
    specialty: 'Classic Fades & Beard Sculpting',
    image: '/images/team/marcus-johnson.jpg',
    bio: 'Specializes in precision fades and traditional barbering techniques.'
  },
  {
    name: 'David Martinez',
    slug: 'david-martinez',
    role: 'Senior Stylist',
    experience: '10 Years',
    specialty: 'Modern Cuts & Color',
    image: 'https://images.pexels.com/photos/1484801/pexels-photo-1484801.jpeg?w=400&q=80',
    bio: 'Expert in contemporary styles and creative color transformations.'
  },
  {
    name: 'James Wilson',
    slug: 'james-wilson',
    role: 'Barber & Grooming Specialist',
    experience: '8 Years',
    specialty: 'Hot Shaves & Grooming',
    image: '/images/team/james-wilson.jpg',
    bio: 'Master of traditional hot towel shaves and luxury grooming services.'
  },
  {
    name: 'Alex Thompson',
    slug: 'alex-thompson',
    role: 'Style Consultant',
    experience: '6 Years',
    specialty: 'Textured Styles & Consultation',
    image: '/images/team/alex-thompson.jpg',
    bio: 'Passionate about helping clients find their perfect style.'
  }
]

const bookWithBarber = (slug) => {
  router.push(`/book/${slug}`)
}

onMounted(() => {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        isVisible.value = true
      }
    })
  }, { threshold: 0.1 })
  
  const section = document.getElementById('team')
  if (section) {
    observer.observe(section)
  }
})
</script>

<template>
  <section id="team" class="team section">
    <div class="container">
      <div class="section-header" :class="{ 'visible': isVisible }">
        <p class="section-label">OUR TEAM</p>
        <h2 class="section-title">Meet Our Master Barbers</h2>
        <div class="divider"></div>
        <p class="section-subtitle">
          Our team of experienced professionals is dedicated to delivering exceptional service 
          and helping you look your absolute best.
        </p>
      </div>
      
      <div class="team-grid">
        <div 
          v-for="(member, index) in team" 
          :key="index"
          class="team-card"
          :class="{ 'visible': isVisible }"
          :style="{ transitionDelay: `${index * 0.1}s` }"
        >
          <div class="team-image-wrapper">
            <img :src="member.image" :alt="member.name" class="team-image" />
            <div class="team-overlay">
              <button class="btn-book" @click="bookWithBarber(member.slug)">Book with {{ member.name.split(' ')[0] }}</button>
            </div>
          </div>
          
          <div class="team-info">
            <h3 class="team-name">{{ member.name }}</h3>
            <p class="team-role">{{ member.role }}</p>
            <div class="team-meta">
              <span class="experience">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <circle cx="12" cy="12" r="10"/>
                  <polyline points="12 6 12 12 16 14"/>
                </svg>
                {{ member.experience }}
              </span>
              <span class="specialty">{{ member.specialty }}</span>
            </div>
            <p class="team-bio">{{ member.bio }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.team {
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

.team-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 2rem;
}

.team-card {
  background-color: var(--secondary-bg);
  border: 1px solid var(--border-color);
  overflow: hidden;
  transition: all 0.4s ease;
  opacity: 0;
  transform: translateY(30px);
}

.team-card.visible {
  opacity: 1;
  transform: translateY(0);
}

.team-card:hover {
  transform: translateY(-10px);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
  border-color: var(--accent-gold);
}

.team-image-wrapper {
  position: relative;
  overflow: hidden;
  aspect-ratio: 3/4;
}

.team-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.4s ease;
  filter: grayscale(20%);
}

.team-card:hover .team-image {
  transform: scale(1.1);
  filter: grayscale(0%);
}

.team-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(to top, rgba(10, 10, 10, 0.9) 0%, transparent 60%);
  display: flex;
  align-items: flex-end;
  justify-content: center;
  padding: 2rem;
  opacity: 0;
  transition: opacity 0.4s ease;
}

.team-card:hover .team-overlay {
  opacity: 1;
}

.btn-book {
  background-color: var(--accent-gold);
  color: var(--primary-bg);
  border: none;
  padding: 0.75rem 1.5rem;
  font-size: 0.875rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  cursor: pointer;
  transition: all 0.3s ease;
}

.btn-book:hover {
  background-color: var(--text-primary);
  transform: translateY(-2px);
}

.team-info {
  padding: 2rem;
}

.team-name {
  font-size: 1.5rem;
  margin-bottom: 0.5rem;
  color: var(--text-primary);
}

.team-role {
  color: var(--accent-gold);
  font-size: 0.875rem;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  margin-bottom: 1rem;
}

.team-meta {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin-bottom: 1rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid var(--border-color);
}

.experience {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.875rem;
  color: var(--text-secondary);
}

.experience svg {
  width: 16px;
  height: 16px;
  color: var(--accent-gold);
}

.specialty {
  font-size: 0.875rem;
  color: var(--text-muted);
  font-style: italic;
}

.team-bio {
  font-size: 0.9rem;
  line-height: 1.6;
  color: var(--text-secondary);
}

@media (max-width: 768px) {
  .team-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 1.5rem;
  }
}

@media (max-width: 480px) {
  .team-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 1rem;
  }
  .team-info {
    padding: 1.25rem;
  }
  .team-name {
    font-size: 1.125rem;
  }
}

@media (max-width: 375px) {
  .team-grid {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
}

@media (max-width: 320px) {
  .team-info {
    padding: 1rem;
  }
}
</style>
