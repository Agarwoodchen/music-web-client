<script setup>
import ThemeProvider from "./components/ThemeProvider.vue"
import ThemeToggle from "./components/ThemeToggle.vue"
</script>

<template>
  <ThemeProvider>
    <router-view />
    <!-- 悬浮在右下角 -->
    <ThemeToggle class="floating-toggle" />
  </ThemeProvider>
</template>

<style scoped>
.logo {
  height: 6em;
  padding: 1.5em;
  will-change: filter;
  transition: filter 300ms;
}
.logo:hover {
  filter: drop-shadow(0 0 2em #646cffaa);
}
.logo.vue:hover {
  filter: drop-shadow(0 0 2em #42b883aa);
}

/* 悬浮按钮样式 */
.floating-toggle {
  position: fixed;
  right: 20px;
  bottom: 20px;
  z-index: 999; /* 确保在最上层 */
}
</style>
