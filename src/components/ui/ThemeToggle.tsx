import { Sun, Moon } from 'lucide-react'
import { useTheme } from '../../context/ThemeContext'

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()

  return (
    <button
      onClick={toggleTheme}
      className="
        p-2.5 rounded-xl
        glass border border-glass-border
        text-text-secondary hover:text-accent
        hover:border-accent/30
        hover:shadow-[0_0_16px_var(--accent-glow)]
        transition-all duration-300
      "
      aria-label={theme === 'dark' ? "Yorug' rejimga o'tish" : "Qorong'u rejimga o'tish"}
    >
      <div className="transition-transform duration-500 ease-out" style={{ transform: theme === 'dark' ? 'rotate(0deg)' : 'rotate(180deg)' }}>
        {theme === 'dark' ? <Moon size={18} /> : <Sun size={18} />}
      </div>
    </button>
  )
}
