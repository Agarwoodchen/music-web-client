<template>
  <div class="music-app" :class="theme">
    <h1>Home 页面</h1>
    <router-link to="/about">去 About 页面</router-link>

    <!-- 登出按钮 -->
    <button class="logout-btn" @click="handleLogout">退出登录</button>
  </div>
</template>

<script setup>
import { inject } from "vue"
import { useRouter } from "vue-router"
import { ThemeSymbol } from "../../theme-context.js"

const router = useRouter()
const themeContext = inject(ThemeSymbol)
if (!themeContext) {
  throw new Error("Theme context not provided")
}
const { theme } = themeContext

// 登出逻辑
const handleLogout = () => {
  localStorage.removeItem("token") // 清除 token
  // localStorage.removeItem("user") // 如果你保存了用户信息，也一并清掉
  router.push("/login") // 跳转到登录页
}

console.log(localStorage.getItem("token"), "token")
</script>

<style scoped>
.logout-btn {
  margin-top: 20px;
  padding: 10px 20px;
  background-color: var(--error-color);
  color: #fff;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  transition: 0.3s;
}
.logout-btn:hover {
  opacity: 0.85;
}
</style>
