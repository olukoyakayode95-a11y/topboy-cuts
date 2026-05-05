import { createRouter, createWebHistory } from 'vue-router'
import Home from '../pages/Home.vue'
import About from '../pages/About.vue'
import Services from '../pages/Services.vue'
import Gallery from '../pages/Gallery.vue'
import Team from '../pages/Team.vue'
import Pricing from '../pages/Pricing.vue'
import Booking from '../pages/Booking.vue'
import FAQ from '../pages/FAQ.vue'
import BookWithBarber from '../pages/BookWithBarber.vue'
import Privacy from '../pages/Privacy.vue'

const routes = [
    { path: '/', name: 'Home', component: Home },
    { path: '/about', name: 'About', component: About },
    { path: '/services', name: 'Services', component: Services },
    { path: '/gallery', name: 'Gallery', component: Gallery },
    { path: '/team', name: 'Team', component: Team },
    { path: '/pricing', name: 'Pricing', component: Pricing },
    { path: '/booking', name: 'Booking', component: Booking },
    { path: '/faq', name: 'FAQ', component: FAQ },
    { path: '/book/:name', name: 'BookWithBarber', component: BookWithBarber },
    { path: '/privacy', name: 'Privacy', component: Privacy },
]

const router = createRouter({
    history: createWebHistory(),
    routes,
    scrollBehavior() {
        return { top: 0 }
    }
})

export default router
