import { Sun, Moon } from 'lucide-react'
import { useTheme } from '../../context/ThemeContext'

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()

  return (
    <button
      onClick={toggleTheme}
      className="p-2 rounded-xl bg-glass-bg border border-glass-border text-text-secondary hover:text-text-primary hover:border-glass-border-hover transition-all duration-200"
      aria-label={theme === 'dark' ? "Yorug' rejimga o'tish" : "Qorong'u rejimga o'tish"}
    >
      <div className="transition-transform duration-300" style={{ transform: theme === 'dark' ? 'rotate(0deg)' : 'rotate(180deg)' }}>
        {theme === 'dark' ? <Moon size={18} /> : <Sun size={18} />}
      </div>
    </button>
  )
}
