import { createRouter, createWebHistory } from 'vue-router'
import Dashboard from '@/views/Dashboard.vue'
import AddDocument from '@/views/AddDocument.vue'

const routes = [
  { path: '/', name: 'Dashboard', component: Dashboard },
  { path: '/add-document', name: 'AddDocument', component: AddDocument }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
