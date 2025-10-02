import { defineStore } from 'pinia'
import { ref, watch, readonly } from 'vue'

export type Theme = 'light' | 'dark' | 'system'

export const useThemeStore = defineStore('theme', () => {
  const theme = ref<Theme>('system')
  const isDark = ref(false)

  const updateTheme = () => {
    const root = document.documentElement
    
    if (theme.value === 'system') {
      const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
      isDark.value = systemPrefersDark
      root.setAttribute('data-theme', systemPrefersDark ? 'dark' : 'light')
    } else {
      isDark.value = theme.value === 'dark'
      root.setAttribute('data-theme', theme.value)
    }
  }

  const setTheme = (newTheme: Theme) => {
    theme.value = newTheme
    localStorage.setItem('theme', newTheme)
    updateTheme()
  }

  const initTheme = () => {
    const savedTheme = localStorage.getItem('theme') as Theme | null
    if (savedTheme) {
      theme.value = savedTheme
    }
    updateTheme()

    // Listen for system theme changes
    if (theme.value === 'system') {
      window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', updateTheme)
    }
  }

  watch(theme, updateTheme)

  return {
    theme: readonly(theme),
    isDark: readonly(isDark),
    setTheme,
    initTheme
  }
})