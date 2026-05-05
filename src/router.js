import { createRouter, createWebHistory } from 'vue-router'
import App from './App.vue'
import Register from './pages/Register.vue'

const routes = [
  {
    path: '/',
    component: App,
    name: 'Home'
  },
  {
    path: '/register',
    component: Register,
    name: 'Register'
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
