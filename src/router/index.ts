import { createRouter, createWebHistory } from 'vue-router'
import universal from '@/layout/universal.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      component: universal,
      children: [
        {
          path: '',
          component: () => import('@/views/home.vue'),
          meta: {
            title: '首页',
            keepAlive: false,
            requireAuth: false,
            transitionName: 'fade'
          }
        },
        {
          path: 'game',
          name: 'Game',
          component: () => import('@/views/game/index.vue'),
          meta: {
            title: '游戏',
            keepAlive: false,
            requireAuth: false,
            transitionName: 'fade'
          }
        },
        // 我的博客
        {
          path: 'blog',
          name: 'Blog',
          component: () => import('@/views/blog/index.vue'),
          meta: {
            title: '日志',
            keepAlive: false,
            requireAuth: false,
            transitionName: 'fade'
          }
        },
        // 项目管理
        {
          path: 'project',
          // name: 'Project',
          // component: () => import('@/views/project/index.vue'),
          meta: {
            title: '项目管理',
            keepAlive: false,
            requireAuth: false,
            transitionName: 'fade'
          },
          children: [
            {
              path: '',
              name: 'ProjectList',
              component: () => import('@/views/project/index.vue'),
              meta: { title: '项目列表', keepAlive: false, requireAuth: false, transitionName: 'fade' }
            },
            { 
              path: 'detail',
              name: 'Detail',
              component: () => import('@/views/project/detail.vue'), 
              meta: { title: '项目详情', keepAlive: false, requireAuth: false, transitionName: 'fade' } 
            },
          ]
        },
      ]
    },
    {
      path: '/:pathMatch(.*)',
      name: '404',
      component: () => import('@/views/404.vue'),
      meta: {
        title: '页面不存在',
        keepAlive: false,
        requireAuth: false,
        transitionName: 'fade'
      }
    }
  ],
})

router.beforeEach((to, from, next) => {
  next()
  document.title = to.meta.title as string
})

export default router
