<script setup>
import { ref, onMounted } from 'vue'

const isVisible = ref(false)

// Gallery using local images (permanent)
const galleryItems = [
  { id: 1, category: '', image: '/images/gallery/topzy-1.png' },
  { id: 2, category: '', image: '/images/gallery/topzy-2.png' },
  { id: 3, category: '', image: '/images/gallery/topzy-3.png' },
  { id: 4, category: '', image: '/images/gallery/topzy-4.png' },
  { id: 5, category: '', image: '/images/gallery/topzy-5.png' },
  { id: 6, category: '', image: '/images/gallery/topzy-6.png' },
  { id: 7, category: '', image: '/images/gallery/topzy-7.png' },
  { id: 8, category: '', image: '/images/gallery/topzy-8.png' },
  { id: 9, category: '', image: '/images/gallery/topzy-9.png' },
  { id: 10, category: ' ', image: '/images/gallery/topzy-10.png' },
  { id: 11, category: '', image: '/images/gallery/topzy-11.png' },
  { id: 12, category: ' ', image: '/images/gallery/topzy-12.png' }
]

onMounted(() => {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        isVisible.value = true
      }
    })
  }, { threshold: 0.1 })
  
  const section = document.getElementById('gallery')
  if (section) {
    observer.observe(section)
  }
})
</script>

<template>
  <section id="gallery" class="gallery section">
    <div class="container">
      <div class="section-header" :class="{ 'visible': isVisible }">
        <p class="section-label">OUR WORK</p>
        <h2 class="section-title">Gallery</h2>
        <div class="divider"></div>
        <p class="section-subtitle">
          Every look tells a story. Our gallery highlights the craftsmanship behind each cut, 
          treatment, and detail, giving you a closer view of the standard we uphold.
        </p>
      </div>
      
      <div class="gallery-grid">
        <div 
          v-for="(item, index) in galleryItems" 
          :key="item.id"
          class="gallery-item"
          :class="{ 'visible': isVisible }"
          :style="{ transitionDelay: `${index * 0.05}s` }"
        >
          <img 
            :src="item.image" 
            :alt="item.category"
            class="gallery-image"
            loading="lazy"
          />
          <div class="gallery-overlay">
            <p class="gallery-category">{{ item.category }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.gallery {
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

.gallery-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.5rem;
}

.gallery-item {
  position: relative;
  aspect-ratio: 1;
  overflow: hidden;
  cursor: pointer;
  opacity: 0;
  transform: scale(0.9);
  transition: all 0.6s ease-out;
}

.gallery-item.visible {
  opacity: 1;
  transform: scale(1);
}

.gallery-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.4s ease;
  filter: grayscale(30%);
}

.gallery-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(to top, rgba(10, 10, 10, 0.95) 0%, transparent 100%);
  display: flex;
  align-items: flex-end;
  justify-content: center;
  padding: 2rem;
  opacity: 0;
  transition: opacity 0.4s ease;
}

.gallery-item:hover .gallery-overlay {
  opacity: 1;
}

.gallery-item:hover .gallery-image {
  transform: scale(1.1);
  filter: grayscale(0%);
}

.gallery-category {
  font-size: 1.25rem;
  font-weight: 600;
  color: var(--accent-gold);
  text-transform: uppercase;
  letter-spacing: 0.1em;
}

@media (max-width: 768px) {
  .gallery-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 0.75rem;
  }
}

@media (max-width: 480px) {
  .gallery-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 0.5rem;
  }
  .gallery-category {
    font-size: 0.875rem;
  }
}

@media (max-width: 375px) {
  .gallery-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 0.4rem;
  }
}

@media (max-width: 320px) {
  .gallery-grid {
    grid-template-columns: 1fr;
    gap: 0.75rem;
  }
}
</style>
