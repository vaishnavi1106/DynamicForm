import React from 'react'
import { Moon, Sun } from 'lucide-react'
import { useTheme } from './Theme'

const ThemeToggle = () => {
  const { isDark, toggle } = useTheme()
  return (
    <button
      onClick={toggle}
      className="btn btn-outline fixed top-4 right-4 z-50 bg-white/70 dark:bg-gray-800/70 backdrop-blur border"
      title="Toggle theme"
    >
      {isDark ? <Sun size={16}/> : <Moon size={16}/>}
    </button>
  )
}
export default ThemeToggle
