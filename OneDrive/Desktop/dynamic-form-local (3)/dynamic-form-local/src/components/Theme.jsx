import React, { useState, useEffect, useContext } from 'react'
const ThemeContext = React.createContext(null)
export const useTheme = () => useContext(ThemeContext)

export const ThemeProvider = ({ children }) => {
  const [isDark, setIsDark] = useState(false)

  useEffect(() => {
    const saved = localStorage.getItem('theme')
    const preferred = saved ?? (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
    setIsDark(preferred === 'dark')
    document.documentElement.classList.toggle('dark', preferred === 'dark')
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark)
    localStorage.setItem('theme', isDark ? 'dark' : 'light')
  }, [isDark])

  return (
    <ThemeContext.Provider value={{ isDark, toggle: ()=> setIsDark(v=>!v) }}>
      <div className="app-surface">{children}</div>
    </ThemeContext.Provider>
  )
}
