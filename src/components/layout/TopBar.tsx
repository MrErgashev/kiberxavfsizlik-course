import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Menu, RotateCcw } from 'lucide-react'
import { useProgress } from '../../context/ProgressContext'
import SearchInput from '../ui/SearchInput'
import ProgressRing from '../ui/ProgressRing'
import ThemeToggle from '../ui/ThemeToggle'

interface TopBarProps {
  onMenuToggle: () => void
}

export default function TopBar({ onMenuToggle }: TopBarProps) {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()
  const { getOverallProgress, resetProgress } = useProgress()
  const progress = getOverallProgress()

  const handleSearch = () => {
    if (query.trim()) {
      navigate(`/search?q=${encodeURIComponent(query.trim())}`)
    }
  }

  return (
    <header className="glass-strong border-b border-glass-border px-4 py-3 flex items-center gap-4">
      <button
        onClick={onMenuToggle}
        className="md:hidden p-2 rounded-xl text-text-muted hover:text-text-primary hover:bg-glass-bg transition-all duration-200"
        aria-label="Menu"
      >
        <Menu size={20} />
      </button>

      <SearchInput
        value={query}
        onChange={setQuery}
        onSubmit={handleSearch}
        placeholder="Darslar va lug'atdan qidiring..."
        className="flex-1 max-w-md"
      />

      <div className="hidden sm:flex items-center gap-3">
        <ProgressRing progress={progress} />
        <button
          onClick={resetProgress}
          className="
            p-2 rounded-xl
            text-text-muted hover:text-text-primary
            hover:bg-glass-bg
            transition-all duration-200
          "
          title="Progressni qaytarish"
        >
          <RotateCcw size={14} />
        </button>
        <ThemeToggle />
      </div>
    </header>
  )
}
