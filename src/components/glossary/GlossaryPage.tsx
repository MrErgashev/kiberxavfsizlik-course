import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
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
      <div className="flex flex-wrap gap-1">
        <button
          onClick={() => setActiveLetter(null)}
          className={`px-2.5 py-1 text-xs rounded-lg font-medium transition-all duration-200 ${
            !activeLetter
              ? 'bg-accent text-white shadow-[0_0_12px_var(--accent-glow)]'
              : 'bg-glass-bg border border-glass-border text-text-secondary hover:border-glass-border-hover hover:text-text-primary'
          }`}
        >
          Hammasi
        </button>
        {alphabet.map(letter => (
          <button
            key={letter}
            onClick={() => { setActiveLetter(letter === activeLetter ? null : letter); setSearch('') }}
            className={`px-2.5 py-1 text-xs rounded-lg font-medium transition-all duration-200 ${
              activeLetter === letter
                ? 'bg-accent text-white shadow-[0_0_12px_var(--accent-glow)]'
                : 'bg-glass-bg border border-glass-border text-text-secondary hover:border-glass-border-hover hover:text-text-primary'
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
          <div key={entry.id} className="bg-glass-bg border border-glass-border rounded-2xl p-5 transition-all duration-200 hover:border-glass-border-hover hover:-translate-y-0.5">
            <h3 className="font-mono text-lg font-bold text-accent">{entry.term}</h3>
            <p className="text-text-secondary mt-2">{entry.uzbekDefinition}</p>
            <div className="mt-3 grid gap-2 text-sm">
              <p><span className="font-semibold text-text-primary">Analogiya:</span> <span className="text-text-secondary">{entry.analogy}</span></p>
              <p><span className="font-semibold text-text-primary">Qachon ishlatiladi:</span> <span className="text-text-secondary">{entry.whenUsed}</span></p>
              <p><span className="font-semibold text-text-primary">Ehtiyot bo'ling:</span> <span className="text-text-secondary">{entry.pitfalls}</span></p>
            </div>
            {entry.relatedLessonIds.length > 0 && (
              <div className="mt-3 flex items-center gap-2 flex-wrap">
                <span className="text-xs text-text-muted">Bog'liq darslar:</span>
                {entry.relatedLessonIds.map(lid => (
                  <Link
                    key={lid}
                    to={`/lesson/${lid}`}
                    className="text-xs bg-accent/10 text-accent px-2 py-0.5 rounded-lg hover:bg-accent/20 transition-colors"
                  >
                    {lid}
                  </Link>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
