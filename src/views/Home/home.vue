<template>
  <div class="music-app" :class="theme">
    <h1>Home 页面</h1>
    <router-link to="/about">去 About 页面</router-link>

    <!-- 使用独立的切换组件 -->
    <!-- <ThemeToggle /> -->
  </div>
</template>

<script setup>
import { inject } from "vue"
import { ThemeSymbol } from "../../theme-context.js"
import ThemeToggle from "../../components/ThemeToggle.vue"

const themeContext = inject(ThemeSymbol)
if (!themeContext) {
  throw new Error("Theme context not provided")
}

const { theme } = themeContext
</script>
