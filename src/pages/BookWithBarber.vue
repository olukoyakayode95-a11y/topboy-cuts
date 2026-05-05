<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()

const barberName = computed(() => route.params.name)

const barbers = {
  'marcus-johnson': {
    name: 'Marcus Johnson',
    role: 'Master Barber',
    experience: '15 Years',
    specialty: 'Classic Fades & Beard Sculpting',
    image: '/images/team/marcus-johnson.jpg',
    bio: 'Specializes in precision fades and traditional barbering techniques.',
    available: ['9:00 AM', '10:00 AM', '11:00 AM', '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM']
  },
  'david-martinez': {
    name: 'David Martinez',
    role: 'Senior Stylist',
    experience: '10 Years',
    specialty: 'Modern Cuts & Color',
    image: 'https://images.pexels.com/photos/1484801/pexels-photo-1484801.jpeg?w=400&q=80',
    bio: 'Expert in contemporary styles and creative color transformations.',
    available: ['9:00 AM', '10:30 AM', '12:00 PM', '2:00 PM', '3:30 PM', '5:00 PM']
  },
  'james-wilson': {
    name: 'James Wilson',
    role: 'Barber & Grooming Specialist',
    experience: '8 Years',
    specialty: 'Hot Shaves & Grooming',
    image: '/images/team/james-wilson.jpg',
    bio: 'Master of traditional hot towel shaves and luxury grooming services.',
    available: ['10:00 AM', '11:00 AM', '1:00 PM', '2:00 PM', '4:00 PM', '5:00 PM']
  },
  'alex-thompson': {
    name: 'Alex Thompson',
    role: 'Style Consultant',
    experience: '12 Years',
    specialty: 'Textured Styles & Consultation',
    image: '/images/team/alex-thompson.jpg',
    bio: 'Passionate about helping clients find their perfect style.',
    available: ['9:00 AM', '11:00 AM', '12:00 PM', '2:00 PM', '3:00 PM', '4:30 PM']
  }
}

const barber = computed(() => barbers[barberName.value])

const formData = ref({
  name: '',
  email: '',
  phone: '',
  service: '',
  date: '',
  time: '',
  message: ''
})

const selectedTime = ref('')
const isSubmitted = ref(false)

const selectTime = (time) => {
  selectedTime.value = time
  formData.value.time = time
}

const handleSubmit = () => {
  isSubmitted.value = true
}

const goBack = () => {
  router.push('/team')
}

onMounted(() => {
  if (!barber.value) {
    router.push('/team')
  }
})
</script>

<template>
  <main class="book-barber-page" v-if="barber">
    <!-- Page Header -->
    <div class="page-header">
      <div class="container">
        <button class="back-btn" @click="goBack">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="15 18 9 12 15 6"/>
          </svg>
          Back to Team
        </button>
        <p class="page-label">BOOK AN APPOINTMENT</p>
        <h1 class="page-title">Book with {{ barber.name.split(' ')[0] }}</h1>
        <div class="divider"></div>
      </div>
    </div>

    <div class="container">
      <div class="booking-layout">

        <!-- Barber Profile Card -->
        <div class="barber-profile">
          <div class="profile-image-wrapper">
            <img :src="barber.image" :alt="barber.name" class="profile-image" />
            <div class="profile-badge">Available Today</div>
          </div>
          <div class="profile-info">
            <h2>{{ barber.name }}</h2>
            <p class="profile-role">{{ barber.role }}</p>
            <div class="profile-divider"></div>
            <div class="profile-meta">
              <div class="meta-item">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <circle cx="12" cy="12" r="10"/>
                  <polyline points="12 6 12 12 16 14"/>
                </svg>
                <span>{{ barber.experience }} Experience</span>
              </div>
              <div class="meta-item">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                </svg>
                <span>{{ barber.specialty }}</span>
              </div>
            </div>
            <p class="profile-bio">{{ barber.bio }}</p>

            <!-- Available Time Slots -->
            <div class="time-slots">
              <h4>Available Time Slots</h4>
              <div class="slots-grid">
                <button
                  v-for="time in barber.available"
                  :key="time"
                  class="slot-btn"
                  :class="{ 'active': selectedTime === time }"
                  @click="selectTime(time)"
                >
                  {{ time }}
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- Booking Form -->
        <div class="booking-form-wrapper">
          <div v-if="!isSubmitted" class="booking-form-card">
            <h3>Your Details</h3>
            <p class="form-subtitle">Fill in your information to confirm your booking with {{ barber.name.split(' ')[0] }}</p>

            <form @submit.prevent="handleSubmit" class="booking-form">
              <div class="form-group">
                <label>Full Name</label>
                <input v-model="formData.name" type="text" placeholder="Your full name" required />
              </div>

              <div class="form-row">
                <div class="form-group">
                  <label>Email</label>
                  <input v-model="formData.email" type="email" placeholder="your@email.com" required />
                </div>
                <div class="form-group">
                  <label>Phone</label>
                  <input v-model="formData.phone" type="tel" placeholder="+1 234 567 8900" required />
                </div>
              </div>

              <div class="form-group">
                <label>Service</label>
                <select v-model="formData.service" required>
                  <option value="" disabled>Select a service</option>
                  <option value="Classic Haircut">Classic Haircut - $35</option>
                  <option value="Beard Trim & Shave">Beard Trim & Shave - $25</option>
                  <option value="Hair & Beard Combo">Hair & Beard Combo - $55</option>
                  <option value="Hair Coloring">Hair Coloring - $45</option>
                  <option value="Luxury Treatment">Luxury Treatment - $75</option>
                  <option value="Special Occasion">Special Occasion - $85</option>
                </select>
              </div>

              <div class="form-row">
                <div class="form-group">
                  <label>Date</label>
                  <input v-model="formData.date" type="date" required />
                </div>
                <div class="form-group">
                  <label>Time</label>
                  <input v-model="formData.time" type="text" :placeholder="selectedTime || 'Select from slots'" readonly required />
                </div>
              </div>

              <div class="form-group">
                <label>Additional Notes</label>
                <textarea v-model="formData.message" placeholder="Any special requests or notes..." rows="3"></textarea>
              </div>

              <!-- Booking Summary -->
              <div class="booking-summary" v-if="formData.service && formData.date && selectedTime">
                <h4>Booking Summary</h4>
                <div class="summary-item">
                  <span>Barber</span>
                  <span>{{ barber.name }}</span>
                </div>
                <div class="summary-item">
                  <span>Service</span>
                  <span>{{ formData.service }}</span>
                </div>
                <div class="summary-item">
                  <span>Date</span>
                  <span>{{ formData.date }}</span>
                </div>
                <div class="summary-item">
                  <span>Time</span>
                  <span>{{ selectedTime }}</span>
                </div>
              </div>

              <button type="submit" class="btn-submit">Confirm Booking</button>
            </form>
          </div>

          <!-- Success Message -->
          <div v-else class="success-card">
            <div class="success-icon">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                <polyline points="22 4 12 14.01 9 11.01"/>
              </svg>
            </div>
            <h2>Booking Confirmed!</h2>
            <p>Your appointment with <strong>{{ barber.name }}</strong> has been successfully booked.</p>
            <div class="success-details">
              <div class="summary-item">
                <span>Service</span>
                <span>{{ formData.service }}</span>
              </div>
              <div class="summary-item">
                <span>Date</span>
                <span>{{ formData.date }}</span>
              </div>
              <div class="summary-item">
                <span>Time</span>
                <span>{{ selectedTime }}</span>
              </div>
            </div>
            <p class="success-note">A confirmation will be sent to <strong>{{ formData.email }}</strong></p>
            <div class="success-buttons">
              <button class="btn-primary" @click="goBack">Back to Team</button>
              <router-link to="/" class="btn-secondary">Go Home</router-link>
            </div>
          </div>
        </div>

      </div>
    </div>
  </main>
</template>

<style scoped>
.book-barber-page {
  min-height: 100vh;
  background-color: var(--primary-bg);
}

.page-header {
  background-color: var(--secondary-bg);
  padding: 7rem 0 3rem;
  text-align: center;
  border-bottom: 1px solid var(--border-color);
  position: relative;
}

.back-btn {
  position: absolute;
  top: 5rem;
  left: 2rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  background: transparent;
  border: 1px solid var(--border-color);
  color: var(--text-secondary);
  padding: 0.5rem 1rem;
  cursor: pointer;
  font-size: 0.875rem;
  transition: all 0.3s ease;
}

.back-btn:hover {
  border-color: var(--accent-gold);
  color: var(--accent-gold);
}

.back-btn svg {
  width: 18px;
  height: 18px;
}

.page-label {
  font-size: 0.875rem;
  font-weight: 600;
  letter-spacing: 0.2em;
  color: var(--accent-gold);
  margin-bottom: 1rem;
  text-transform: uppercase;
}

.page-title {
  font-size: clamp(2rem, 4vw, 3.5rem);
  margin-bottom: 1.5rem;
}

.divider {
  width: 80px;
  height: 3px;
  background-color: var(--accent-gold);
  margin: 0 auto;
}

.booking-layout {
  display: grid;
  grid-template-columns: 1fr 1.5fr;
  gap: 3rem;
  padding: 4rem 0;
  align-items: start;
}

/* Barber Profile */
.barber-profile {
  position: sticky;
  top: 100px;
}

.profile-image-wrapper {
  position: relative;
  margin-bottom: 2rem;
}

.profile-image {
  width: 100%;
  aspect-ratio: 3/4;
  object-fit: cover;
  border: 2px solid var(--border-color);
  display: block;
}

.profile-badge {
  position: absolute;
  bottom: 1rem;
  left: 1rem;
  background-color: var(--accent-gold);
  color: var(--primary-bg);
  padding: 0.4rem 1rem;
  font-size: 0.8rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.profile-info h2 {
  font-size: 2rem;
  margin-bottom: 0.5rem;
}

.profile-role {
  color: var(--accent-gold);
  font-size: 0.875rem;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  margin-bottom: 1.5rem;
}

.profile-divider {
  width: 60px;
  height: 2px;
  background-color: var(--accent-gold);
  margin-bottom: 1.5rem;
}

.profile-meta {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  margin-bottom: 1.5rem;
}

.meta-item {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  color: var(--text-secondary);
  font-size: 0.9rem;
}

.meta-item svg {
  width: 18px;
  height: 18px;
  color: var(--accent-gold);
  flex-shrink: 0;
}

.profile-bio {
  color: var(--text-secondary);
  line-height: 1.8;
  margin-bottom: 2rem;
  font-size: 0.95rem;
}

/* Time Slots */
.time-slots h4 {
  font-size: 1rem;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--text-primary);
  margin-bottom: 1rem;
}

.slots-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0.75rem;
}

.slot-btn {
  background-color: var(--secondary-bg);
  border: 1px solid var(--border-color);
  color: var(--text-secondary);
  padding: 0.6rem 0.5rem;
  font-size: 0.8rem;
  cursor: pointer;
  transition: all 0.3s ease;
  text-align: center;
}

.slot-btn:hover {
  border-color: var(--accent-gold);
  color: var(--accent-gold);
}

.slot-btn.active {
  background-color: var(--accent-gold);
  border-color: var(--accent-gold);
  color: var(--primary-bg);
  font-weight: 600;
}

/* Booking Form */
.booking-form-card {
  background-color: var(--secondary-bg);
  border: 1px solid var(--border-color);
  padding: 3rem;
}

.booking-form-card h3 {
  font-size: 2rem;
  margin-bottom: 0.5rem;
}

.form-subtitle {
  color: var(--text-secondary);
  margin-bottom: 2rem;
  line-height: 1.6;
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
  gap: 0.5rem;
}

.form-group label {
  font-size: 0.875rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--text-secondary);
}

.form-group input,
.form-group select,
.form-group textarea {
  background-color: var(--primary-bg);
  border: 1px solid var(--border-color);
  color: var(--text-primary);
  padding: 1rem;
  font-family: 'Inter', sans-serif;
  font-size: 1rem;
  transition: all 0.3s ease;
  width: 100%;
}

.form-group input:focus,
.form-group select:focus,
.form-group textarea:focus {
  outline: none;
  border-color: var(--accent-gold);
}

.form-group textarea {
  resize: vertical;
}

/* Booking Summary */
.booking-summary {
  background-color: var(--primary-bg);
  border: 1px solid var(--accent-gold);
  padding: 1.5rem;
}

.booking-summary h4 {
  font-size: 1rem;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--accent-gold);
  margin-bottom: 1rem;
}

.summary-item {
  display: flex;
  justify-content: space-between;
  padding: 0.5rem 0;
  border-bottom: 1px solid var(--border-color);
  font-size: 0.9rem;
}

.summary-item:last-child {
  border-bottom: none;
}

.summary-item span:first-child {
  color: var(--text-muted);
}

.summary-item span:last-child {
  color: var(--text-primary);
  font-weight: 600;
}

.btn-submit {
  width: 100%;
  background-color: var(--accent-gold);
  color: var(--primary-bg);
  border: none;
  padding: 1.25rem;
  font-size: 1rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  cursor: pointer;
  transition: all 0.3s ease;
}

.btn-submit:hover {
  background-color: var(--text-primary);
  transform: translateY(-2px);
  box-shadow: 0 10px 30px rgba(212, 175, 55, 0.3);
}

/* Success Card */
.success-card {
  background-color: var(--secondary-bg);
  border: 1px solid var(--accent-gold);
  padding: 4rem 3rem;
  text-align: center;
}

.success-icon {
  width: 80px;
  height: 80px;
  background-color: rgba(212, 175, 55, 0.1);
  border: 2px solid var(--accent-gold);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 2rem;
}

.success-icon svg {
  width: 40px;
  height: 40px;
  color: var(--accent-gold);
}

.success-card h2 {
  font-size: 2.5rem;
  margin-bottom: 1rem;
}

.success-card > p {
  color: var(--text-secondary);
  margin-bottom: 2rem;
  font-size: 1.1rem;
}

.success-details {
  background-color: var(--primary-bg);
  padding: 1.5rem;
  margin-bottom: 2rem;
  text-align: left;
}

.success-note {
  color: var(--text-muted);
  font-size: 0.9rem;
  margin-bottom: 2rem;
}

.success-buttons {
  display: flex;
  gap: 1rem;
  justify-content: center;
  flex-wrap: wrap;
}

.success-buttons .btn-primary {
  background-color: var(--accent-gold);
  color: var(--primary-bg);
  padding: 1rem 2rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  cursor: pointer;
  border: none;
  transition: all 0.3s ease;
}

.success-buttons .btn-secondary {
  background-color: transparent;
  color: var(--text-primary);
  padding: 1rem 2rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  border: 2px solid var(--accent-gold);
  transition: all 0.3s ease;
  text-decoration: none;
  display: inline-block;
}

.success-buttons .btn-secondary:hover {
  background-color: var(--accent-gold);
  color: var(--primary-bg);
}

@media (max-width: 968px) {
  .booking-layout {
    grid-template-columns: 1fr;
  }

  .barber-profile {
    position: static;
  }

  .profile-image {
    aspect-ratio: 16/9;
    object-position: top;
  }

  .back-btn {
    top: 4.5rem;
    left: 1rem;
  }
}

@media (max-width: 640px) {
  .booking-form-card {
    padding: 2rem 1.5rem;
  }

  .form-row {
    grid-template-columns: 1fr;
  }

  .slots-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>
