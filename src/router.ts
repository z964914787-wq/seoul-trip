import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from './views/HomeView.vue'
import JiangxiView from './views/JiangxiView.vue'
import JiangxiOverviewView from './views/jiangxi/JiangxiOverviewView.vue'
import JiangxiRouteView from './views/jiangxi/JiangxiRouteView.vue'
import JiangxiItineraryView from './views/jiangxi/JiangxiItineraryView.vue'
import JiangxiPrepView from './views/jiangxi/JiangxiPrepView.vue'
import JiangxiExpensesView from './views/jiangxi/JiangxiExpensesView.vue'
import UsView from './views/UsView.vue'

export const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/', name: 'home', component: HomeView, meta: { space: 'folder' } },
    {
      path: '/jiangxi',
      name: 'jiangxi-space',
      component: JiangxiView,
      meta: { space: 'jiangxi' },
      children: [
        { path: '', name: 'jiangxi-overview', component: JiangxiOverviewView },
        { path: 'route', name: 'jiangxi-route', component: JiangxiRouteView },
        { path: 'places', redirect: '/jiangxi/route' },
        { path: 'itinerary', name: 'jiangxi-itinerary', component: JiangxiItineraryView },
        { path: 'prep', name: 'jiangxi-prep', component: JiangxiPrepView },
        { path: 'expenses', name: 'jiangxi-expenses', component: JiangxiExpensesView },
      ],
    },
    { path: '/us', name: 'us', component: UsView, meta: { space: 'us' } },
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
  scrollBehavior() {
    return { top: 0, behavior: 'smooth' }
  },
})
