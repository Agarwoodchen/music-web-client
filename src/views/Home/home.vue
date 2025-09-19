<template>
  <div class="music-app" :class="theme">
    <h1>Home 页面</h1>
    <!-- 点击跳转到 About -->
    <router-link to="/about">去 About 页面</router-link>
    <button class="theme-toggle" @click="toggleTheme">
      <i :class="theme === 'dark' ? 'icon-sun' : 'icon-moon'"></i>
      {{ theme === "dark" ? "亮色模式" : "暗色模式" }}
    </button>
  </div>
</template>

<script setup>
import { inject, onMounted } from "vue";
import { ThemeSymbol } from "../../theme-context";
const themeContext = inject(ThemeSymbol);
if (!themeContext) {
  throw new Error("Theme context not provided");
}

const { theme, toggleTheme } = themeContext;
</script>

<style scoped>
.music-app {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background-color: var(--bg-color);
  color: var(--text-color);
  transition: background-color 0.3s, color 0.3s;
}
</style>
