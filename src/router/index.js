import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home/home.vue'
import About from '../views/About/about.vue'
import Login from '../views/Login/login.vue'
import Welcome from '../views/welcome/welcome.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home,
    meta: { requiresAuth: true }, // 首页需要登录
  },
  {
    path: '/about',
    name: 'About',
    component: About,
    meta: { requiresAuth: true }, // About 也需要登录
  },
  {
    path: '/login',
    name: 'Login',
    component: Login,
  },
  {
    path: '/welcome',
    name: 'Welcome',
    component: Welcome,
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

// 路由守卫
router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('token')

  if (to.meta.requiresAuth && !token) {
    // 没有登录 → 跳到 welcome
    next({ path: '/welcome' })
  } else if (to.path === '/login' && token) {
    // 已经登录，还去 login → 跳首页
    next({ path: '/' })
  } else {
    next()
  }
})

export default router
