import { Search } from 'lucide-react'

interface SearchInputProps {
  value: string
  onChange: (value: string) => void
  onSubmit?: () => void
  placeholder?: string
  className?: string
}

export default function SearchInput({ value, onChange, onSubmit, placeholder = 'Qidiring...', className = '' }: SearchInputProps) {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit?.()
  }

  return (
    <form onSubmit={handleSubmit} className={`relative ${className}`}>
      <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-muted" />
      <input
        type="text"
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        className="
          w-full pl-10 pr-4 py-2.5 text-sm rounded-xl
          bg-glass-bg-strong backdrop-blur-sm
          border border-glass-border
          text-text-primary placeholder:text-text-muted
          neu-inset
          focus:outline-none focus:ring-2 focus:ring-accent-ring focus:border-accent/30
          transition-all duration-300
        "
      />
    </form>
  )
}
