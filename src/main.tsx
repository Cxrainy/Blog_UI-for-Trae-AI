import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'

// 确保在应用启动时应用主题
const applyInitialTheme = () => {
  const root = window.document.documentElement
  const storedTheme = localStorage.getItem('theme-storage')
  
  let theme = 'system'
  if (storedTheme) {
    try {
      const parsed = JSON.parse(storedTheme)
      theme = parsed.state?.theme || 'system'
    } catch (error) {
      console.warn('Failed to parse stored theme:', error)
    }
  }

  root.classList.remove('light', 'dark')
  
  if (theme === 'system') {
    const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light'
    root.classList.add(systemTheme)
  } else {
    root.classList.add(theme)
  }
}

// 立即应用主题，避免闪烁
applyInitialTheme()

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)