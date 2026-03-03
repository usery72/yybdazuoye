import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/container/HomeView.vue'  
import component from 'element-plus/es/components/tree-select/src/tree-select-option.mjs'

const routes = [
  {
    path: '/',
    redirect: '/c'   // 访问 / 时自动跳转到 /c
  },
  {
  path: '/c',
  component: () => import('../views/container/ContainerView.vue'),
  children: [
    {
      path:'',
      component:HomeView
    },
    {
      path: 'p1',               
      component: () => import('../views/container/P1View.vue'),
    },
    {
      path: 'p2',               
      component: () => import('../views/container/P2View.vue'),
    }
  ]
},
{
  path: '/b',
  component: () => import('../views/yonghu/yView.vue'),
  children: [
    {
      path:'',
      component: () => import('../views/yonghu/view.vue')
    },
    {
      path: 'p3',              
      component: () => import('../views/yonghu/P3View.vue'),
    },
    {
      path: 'p4',             
      component: () => import('../views/yonghu/P4View.vue'),
    },
    {
      path: 'p5',               
      component: () => import('../views/yonghu/P5View.vue'),
    }
  ]
}
]
  


const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router