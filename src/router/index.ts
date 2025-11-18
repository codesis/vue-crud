import { createRouter, createWebHistory } from 'vue-router'
import ItemsView from '../views/ItemsView.vue'
import CreateItem from '../components/CreateItem.vue'
import EditItem from '../components/EditItem.vue'
import Item from '../components/TheItem.vue'
import AboutView from '@/views/AboutView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: ItemsView,
    },
    {
      path: '/about',
      name: 'about',
      component: AboutView,
    },
    {
      path: '/items/create',
      name: 'create-item',
      component: CreateItem,
    },
    {
      path: '/items/edit/:id',
      name: 'edit-item',
      component: EditItem,
    },
    {
      path: '/items/:id',
      name: 'item',
      component: Item,
    },
  ],
})

export default router
