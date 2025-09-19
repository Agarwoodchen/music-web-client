<template>
  <button class="theme-toggle" @click="toggleTheme">
    <i :class="theme === 'dark' ? 'icon-sun' : 'icon-moon'"></i>
    {{ theme === "dark" ? "切换到亮色模式" : "切换到暗色模式" }}
  </button>
</template>

<script setup>
import { inject } from "vue"
import { ThemeSymbol } from "../theme-context.js"

const themeContext = inject(ThemeSymbol)
if (!themeContext) {
  throw new Error("Theme context not provided")
}

const { theme, toggleTheme } = themeContext
</script>

<style scoped>
.theme-toggle {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 12px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  background: var(--btn-bg, #eee);
  color: var(--btn-text, #333);
  transition: background 0.3s, color 0.3s;
}

.theme-toggle:hover {
  background: var(--btn-bg-hover, #ddd);
}
</style>
