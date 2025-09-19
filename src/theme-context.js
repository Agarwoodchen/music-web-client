// theme-context.js
import { ref } from 'vue'

// 可选主题
const themes = ['light', 'dark']

// 当前主题
const theme = ref('light')

// 切换主题
function toggleTheme() {
  theme.value = theme.value === 'light' ? 'dark' : 'light'
}

// 设置主题
function setTheme(t) {
  if (themes.includes(t)) {
    theme.value = t
  }
}

// 导出 context
export const ThemeContext = {
  theme,
  toggleTheme,
  setTheme,
}

// 提供/注入用的 Symbol
export const ThemeSymbol = Symbol('ThemeContext')
