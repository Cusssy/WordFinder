import { createWebHistory, createRouter } from 'vue-router'

import HomeView from '../views/HomeView.vue'
import SearchView from '../views/SearchView.vue'
import StatsView from '../views/StatsView.vue'
import ChangeLogsView from '@/views/ChangeLogsView.vue'


const routes = [
  { path: '/', component: HomeView },
  { path: '/search', component: SearchView },
  { path: '/stats', component: StatsView },
  { path: '/changelogs', component: ChangeLogsView }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router