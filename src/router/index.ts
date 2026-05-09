import {createRouter, createWebHistory} from 'vue-router'
import VirtualList from '../pages/VirtualList.vue'

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: [
        {
            path: '/virtual-list',
            name: 'VirtualList',
            component: VirtualList,
        }
    ],
})

export default router
