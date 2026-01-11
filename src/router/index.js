import HomeView from '@/views/HomeView.vue'
import ProductView from '@/views/ProductView.vue'
import CartView from '@/views/CartView.vue'
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
    path: '/', 
    name: 'home', 
    component: HomeView},
    {
    path: '/products',
    name:'products',
    component: ProductView},
    {
    path: '/Cart',
    name: 'cart', 
    component: CartView}
  ],
})

export default router
