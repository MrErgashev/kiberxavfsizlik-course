import { useState, useMemo } from 'react'
import { BookOpen } from 'lucide-react'
import glossaryData from '../../data/glossary.json'
import type { GlossaryEntry } from '../../types/glossary'
import PageHeader from '../ui/PageHeader'
import SearchInput from '../ui/SearchInput'

const entries = glossaryData as GlossaryEntry[]
const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')

export default function GlossaryPage() {
  const [search, setSearch] = useState('')
  const [activeLetter, setActiveLetter] = useState<string | null>(null)

  const filtered = useMemo(() => {
    let result = entries
    if (activeLetter) {
      result = result.filter(e => e.term.toUpperCase().startsWith(activeLetter))
    }
    if (search.trim()) {
      const q = search.toLowerCase()
      result = result.filter(e =>
        e.term.toLowerCase().includes(q) ||
        e.uzbekDefinition.toLowerCase().includes(q)
      )
    }
    return result.sort((a, b) => a.term.localeCompare(b.term))
  }, [search, activeLetter])

  return (
    <div className="space-y-6">
      <PageHeader
        icon={BookOpen}
        iconColor="green"
        title="Glossary (Lug'at)"
        subtitle="Barcha kiberxavfsizlik atamalari bir joyda"
      />

      {/* Search */}
      <SearchInput
        value={search}
        onChange={val => { setSearch(val); setActiveLetter(null) }}
        placeholder="Termin qidiring..."
      />

      {/* Alphabet filter */}
      <div className="flex flex-wrap gap-1.5">
        <button
          onClick={() => setActiveLetter(null)}
          className={`px-3 py-1.5 text-xs rounded-lg font-semibold transition-all duration-300 ${
            !activeLetter
              ? 'bg-gradient-to-r from-accent to-accent-hover text-white shadow-[0_0_16px_var(--accent-glow)]'
              : 'glass border border-glass-border text-text-secondary hover:border-glass-border-hover hover:text-text-primary'
          }`}
        >
          Hammasi
        </button>
        {alphabet.map(letter => (
          <button
            key={letter}
            onClick={() => { setActiveLetter(letter === activeLetter ? null : letter); setSearch('') }}
            className={`px-2.5 py-1.5 text-xs rounded-lg font-semibold transition-all duration-300 ${
              activeLetter === letter
                ? 'bg-gradient-to-r from-accent to-accent-hover text-white shadow-[0_0_16px_var(--accent-glow)]'
                : 'glass border border-glass-border text-text-secondary hover:border-glass-border-hover hover:text-text-primary'
            }`}
          >
            {letter}
          </button>
        ))}
      </div>

      {/* Entries */}
      <div className="space-y-4">
        {filtered.length === 0 && (
          <p className="text-sm text-text-muted text-center py-8">Hech narsa topilmadi</p>
        )}
        {filtered.map(entry => (
          <div key={entry.id} className="glass-card glass-card-hover rounded-2xl p-5 transition-all duration-300 hover:-translate-y-0.5 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-glass-highlight to-transparent rounded-2xl pointer-events-none" />
            <div className="relative z-10">
              <h3 className="font-mono text-lg font-bold text-accent">{entry.term}</h3>
              <p className="text-text-secondary mt-2">{entry.uzbekDefinition}</p>
              <div className="mt-3 grid gap-2 text-sm">
                <p><span className="font-semibold text-text-primary">Analogiya:</span> <span className="text-text-secondary">{entry.analogy}</span></p>
                <p><span className="font-semibold text-text-primary">Qachon ishlatiladi:</span> <span className="text-text-secondary">{entry.whenUsed}</span></p>
                <p><span className="font-semibold text-text-primary">Ehtiyot bo'ling:</span> <span className="text-text-secondary">{entry.pitfalls}</span></p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
