import { createRouter, createWebHistory } from 'vue-router'
import Home from '../pages/home/home.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home,
  },
]

export const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})
