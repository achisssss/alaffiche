import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import AccessView from '@/views/AccessView.vue'
import FilmDescription from '@/components/FilmDescription.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'accueil', component: HomeView },
    { path: '/acces', name: 'acces', component: AccessView },
    { path: '/film/:id', name: 'film', component: FilmDescription },
  ],
  // Affiche chaque nouvelle page depuis le haut
  scrollBehavior(to, from, savedPosition) {
    return savedPosition || { top: 0 }
  },
})

export default router
