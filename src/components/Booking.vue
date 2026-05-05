<script setup>
import { ref, onMounted } from 'vue'

const isVisible = ref(false)
const formData = ref({
  name: '',
  email: '',
  phone: '',
  service: '',
  date: '',
  time: '',
  message: ''
})

const handleSubmit = () => {
  alert('Booking request submitted! We will contact you shortly.')
  // Reset form
  formData.value = {
    name: '',
    email: '',
    phone: '',
    service: '',
    date: '',
    time: '',
    message: ''
  }
}

onMounted(() => {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        isVisible.value = true
      }
    })
  }, { threshold: 0.1 })
  
  const section = document.getElementById('booking')
  if (section) {
    observer.observe(section)
  }
})
</script>

<template>
  <section id="booking" class="booking section">
    <div class="container">
      <div class="booking-content" :class="{ 'visible': isVisible }">
        <div class="booking-info">
          <p class="section-label">GET IN TOUCH</p>
          <h2>Ready For Your Best Look Yet?</h2>
          <div class="divider"></div>
          <p class="booking-description">
            Step into a grooming experience where precision meets style. Whether it's a fresh cut, 
            beard care, or luxury treatments, we've got you covered. Your next transformation starts 
            with a single click.
          </p>
          
          <div class="contact-details">
            <div class="contact-item">
              <div class="contact-icon">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                  <circle cx="12" cy="10" r="3"/>
                </svg>
              </div>
              <div>
                <h4>Location</h4>
                <p>07 Erinlu idotun<br>Ogun, State</p>
              </div>
            </div>
            
            <div class="contact-item">
              <div class="contact-icon">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                </svg>
              </div>
              <div>
                <h4>Phone</h4>
                <p>(+234) 808 521 5005 </p>
              </div>
            </div>
            
            <div class="contact-item">
              <div class="contact-icon">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <circle cx="12" cy="12" r="10"/>
                  <polyline points="12 6 12 12 16 14"/>
                </svg>
              </div>
              <div>
                <h4>Hours</h4>
                <p>Mon-Fri: 9AM - 8PM<br>Sat-Sun: 10AM - 6PM</p>
              </div>
            </div>
          </div>
        </div>
        
        <div class="booking-form-container">
          <form @submit.prevent="handleSubmit" class="booking-form">
            <div class="form-group">
              <input 
                v-model="formData.name" 
                type="text" 
                placeholder="Your Name" 
                required
              />
            </div>
            
            <div class="form-row">
              <div class="form-group">
                <input 
                  v-model="formData.email" 
                  type="email" 
                  placeholder="Email Address" 
                  required
                />
              </div>
              
              <div class="form-group">
                <input 
                  v-model="formData.phone" 
                  type="tel" 
                  placeholder="Phone Number" 
                  required
                />
              </div>
            </div>
            
            <div class="form-group">
              <select v-model="formData.service" required>
                <option value="" disabled>Select Service</option>

                <optgroup label="── HAIRCUTS ──">
                  <option value="Classic Haircut">Classic Haircut - $35</option>
                  <option value="Crew Cut">Crew Cut - $30</option>
                  <option value="Buzz Cut">Buzz Cut - $25</option>
                  <option value="Fade Haircut">Fade Haircut - $40</option>
                  <option value="Taper Fade">Taper Fade - $40</option>
                  <option value="High Fade">High Fade - $45</option>
                  <option value="Low Fade">Low Fade - $40</option>
                  <option value="Skin Fade">Skin Fade - $45</option>
                  <option value="Undercut">Undercut - $40</option>
                  <option value="Pompadour">Pompadour - $45</option>
                  <option value="Quiff">Quiff - $40</option>
                  <option value="French Crop">French Crop - $35</option>
                  <option value="Caesar Cut">Caesar Cut - $35</option>
                  <option value="Ivy League">Ivy League - $40</option>
                  <option value="Textured Crop">Textured Crop - $40</option>
                </optgroup>

                <optgroup label="── BEARD SERVICES ──">
                  <option value="Beard Trim">Beard Trim - $20</option>
                  <option value="Beard Shape & Line Up">Beard Shape & Line Up - $25</option>
                  <option value="Full Beard Styling">Full Beard Styling - $30</option>
                  <option value="Hot Towel Shave">Hot Towel Shave - $35</option>
                  <option value="Clean Shave">Clean Shave - $25</option>
                  <option value="Beard Coloring">Beard Coloring - $40</option>
                </optgroup>

                <optgroup label="── COMBO PACKAGES ──">
                  <option value="Hair & Beard Combo">Hair & Beard Combo - $55</option>
                  <option value="Fade & Beard Combo">Fade & Beard Combo - $60</option>
                  <option value="Full Grooming Package">Full Grooming Package - $75</option>
                </optgroup>

                <optgroup label="── HAIR TREATMENTS ──">
                  <option value="Hair Coloring">Hair Coloring - $45</option>
                  <option value="Hair Highlights">Hair Highlights - $55</option>
                  <option value="Scalp Treatment">Scalp Treatment - $50</option>
                  <option value="Deep Conditioning">Deep Conditioning - $45</option>
                  <option value="Luxury Scalp Massage">Luxury Scalp Massage - $35</option>
                </optgroup>

                <optgroup label="── PREMIUM SERVICES ──">
                  <option value="Luxury Treatment">Luxury Treatment - $75</option>
                  <option value="VIP Full Service">VIP Full Service - $95</option>
                  <option value="Special Occasion Styling">Special Occasion Styling - $85</option>
                  <option value="Wedding Grooming">Wedding Grooming - $100</option>
                  <option value="Kids Haircut">Kids Haircut - $20</option>
                </optgroup>
              </select>
            </div>
            
            <div class="form-row">
              <div class="form-group">
                <input 
                  v-model="formData.date" 
                  type="date" 
                  required
                />
              </div>
              
              <div class="form-group">
                <input 
                  v-model="formData.time" 
                  type="time" 
                  required
                />
              </div>
            </div>
            
            <div class="form-group">
              <textarea 
                v-model="formData.message" 
                placeholder="Additional Notes (Optional)" 
                rows="4"
              ></textarea>
            </div>
            
            <button type="submit" class="btn-primary btn-full">Book Appointment</button>
          </form>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.booking {
  background-color: var(--secondary-bg);
  position: relative;
}

.booking-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: start;
  opacity: 0;
  transform: translateY(50px);
  transition: all 0.8s ease-out;
}

.booking-content.visible {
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

.booking-info h2 {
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

.booking-description {
  margin-bottom: 3rem;
  line-height: 1.8;
  color: var(--text-secondary);
}

.contact-details {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.contact-item {
  display: flex;
  gap: 1.5rem;
  align-items: start;
  transition: transform 0.3s ease;
}

.contact-item:hover {
  transform: translateX(10px);
}

.contact-icon {
  width: 60px;
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: var(--primary-bg);
  border: 1px solid var(--border-color);
  flex-shrink: 0;
  transition: all 0.3s ease;
}

.contact-icon svg {
  width: 28px;
  height: 28px;
  color: var(--accent-gold);
  transition: all 0.3s ease;
}

.contact-item:hover .contact-icon {
  background-color: var(--accent-gold);
  border-color: var(--accent-gold);
  transform: scale(1.1);
}

.contact-item:hover .contact-icon svg {
  color: var(--primary-bg);
}

.contact-item h4 {
  font-size: 1.125rem;
  margin-bottom: 0.5rem;
  color: var(--text-primary);
}

.contact-item p {
  color: var(--text-secondary);
  line-height: 1.6;
}

.booking-form-container {
  background-color: var(--primary-bg);
  padding: 3rem;
  border: 1px solid var(--border-color);
}

.booking-form {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
}

.form-group {
  display: flex;
  flex-direction: column;
}

.form-group input,
.form-group select,
.form-group textarea {
  width: 100%;
  padding: 1rem;
  background-color: var(--secondary-bg);
  border: 1px solid var(--border-color);
  color: var(--text-primary);
  font-family: 'Inter', sans-serif;
  font-size: 1rem;
  transition: all 0.3s ease;
}

.form-group input:focus,
.form-group select:focus,
.form-group textarea:focus {
  outline: none;
  border-color: var(--accent-gold);
  background-color: var(--primary-bg);
}

.form-group select {
  cursor: pointer;
}

.form-group textarea {
  resize: vertical;
  min-height: 100px;
}

.btn-full {
  width: 100%;
}

@media (max-width: 968px) {
  .booking-content {
    grid-template-columns: 1fr;
    gap: 3rem;
  }
  .booking-form-container {
    padding: 2rem;
  }
  .form-row {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 480px) {
  .booking-form-container {
    padding: 1.5rem 1.25rem;
  }
  .contact-icon {
    width: 48px;
    height: 48px;
  }
  .contact-icon svg {
    width: 22px;
    height: 22px;
  }
}

@media (max-width: 375px) {
  .booking-form-container {
    padding: 1.25rem 1rem;
  }
  .contact-item {
    gap: 1rem;
  }
  .booking-info h2 {
    font-size: 1.5rem;
  }
}

@media (max-width: 320px) {
  .booking-form-container {
    padding: 1rem 0.875rem;
  }
}
</style>
