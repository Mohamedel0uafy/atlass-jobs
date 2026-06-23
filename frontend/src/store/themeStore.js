import { create } from 'zustand'

export const useThemeStore = create((set) => ({
  isDark: false,
  
  toggleTheme: () => set((state) => {
    const newIsDark = !state.isDark
    localStorage.setItem('theme', newIsDark ? 'dark' : 'light')
    document.documentElement.classList.toggle('dark', newIsDark)
    return { isDark: newIsDark }
  }),
  
  init: () => {
    const savedTheme = localStorage.getItem('theme')
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    const isDark = savedTheme === 'dark' || (!savedTheme && prefersDark)
    
    document.documentElement.classList.toggle('dark', isDark)
    set({ isDark })
  },
}))
