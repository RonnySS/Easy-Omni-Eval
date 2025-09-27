import { createRouter, createWebHashHistory, RouteRecordRaw } from 'vue-router'

const Home = () => import('../pages/Home.vue')
const Evals = () => import('../evals/index.vue')

const routes: RouteRecordRaw[] = [
  { path: '/', name: 'home', component: Home },
  { path: '/evals', name: 'evals', component: Evals }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

export default router


