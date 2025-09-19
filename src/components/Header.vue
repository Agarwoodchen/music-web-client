<template>
  <header class="header">
    <div class="logo">🎵 MusicWeb</div>
    <nav class="nav">
      <router-link to="/" class="nav-link">首页</router-link>
      <router-link to="/about" class="nav-link">关于</router-link>
    </nav>

    <!-- 登出按钮 -->
    <button v-if="token" class="logout-btn" @click="handleLogout">退出登录</button>
  </header>
</template>

<script setup>
import { useRouter } from "vue-router"
import { inject, computed } from "vue"
import { ThemeSymbol } from "../theme-context.js"

const router = useRouter()
const themeContext = inject(ThemeSymbol)
if (!themeContext) throw new Error("Theme context not provided")
const { theme } = themeContext

// token 状态
const token = computed(() => localStorage.getItem("token"))

// 登出逻辑
const handleLogout = () => {
  localStorage.removeItem("token")
  router.push("/login")
}
</script>

<style scoped>
.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: var(--header-bg);
  padding: 1rem 2rem;
  box-shadow: 0 2px 6px var(--shadow-color);
}
.logo {
  font-size: 1.5rem;
  font-weight: bold;
  color: var(--link-color);
}
.nav {
  display: flex;
  gap: 1.5rem;
}
.nav-link {
  color: var(--text-color);
  font-weight: 500;
  transition: color 0.3s;
}
.nav-link:hover {
  color: var(--link-color);
}
.logout-btn {
  padding: 6px 12px;
  border-radius: 6px;
  border: none;
  cursor: pointer;
  background-color: var(--error-color);
  color: #fff;
  transition: opacity 0.3s;
}
.logout-btn:hover {
  opacity: 0.85;
}
</style>
