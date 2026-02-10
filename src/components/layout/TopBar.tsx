import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, Menu, RotateCcw } from 'lucide-react'
import { useProgress } from '../../context/ProgressContext'

interface TopBarProps {
  onMenuToggle: () => void
}

export default function TopBar({ onMenuToggle }: TopBarProps) {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()
  const { getOverallProgress, resetProgress } = useProgress()
  const progress = getOverallProgress()

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (query.trim()) {
      navigate(`/search?q=${encodeURIComponent(query.trim())}`)
    }
  }

  return (
    <header className="bg-white border-b border-slate-200 px-4 py-3 flex items-center gap-4">
      <button
        onClick={onMenuToggle}
        className="md:hidden p-2 rounded-lg hover:bg-slate-100 transition-colors"
        aria-label="Menu"
      >
        <Menu size={20} />
      </button>

      <form onSubmit={handleSearch} className="flex-1 max-w-md">
        <div className="relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Darslar va lug'atdan qidiring..."
            className="w-full pl-9 pr-4 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-light focus:border-transparent"
          />
        </div>
      </form>

      <div className="hidden sm:flex items-center gap-3">
        <div className="flex items-center gap-2">
          <div className="w-32 h-2 bg-slate-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-primary-light rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
          <span className="text-xs text-slate-500 whitespace-nowrap">{progress}%</span>
        </div>
        <button
          onClick={resetProgress}
          className="p-1.5 rounded hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors"
          title="Progressni qaytarish"
        >
          <RotateCcw size={14} />
        </button>
      </div>
    </header>
  )
}
