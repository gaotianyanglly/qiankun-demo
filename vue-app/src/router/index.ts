import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import AboutView from '../views/AboutView.vue'

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: [
        {
            path: '/',
            name: 'home',
            meta: {
                title: '首页',
            },
            redirect: {
                name: 'commonPrefix',
            },
            children: [
                {
                    path: '/home',
                    name: 'commonPrefix',
                    meta: {
                        title: '首页',
                    },
                    component: HomeView,
                },
            ],
        },

        {
            path: '/about',
            name: 'about',
            component: AboutView
        }
    ]
})

export default router