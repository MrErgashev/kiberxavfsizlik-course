import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { BookOpen, Search } from 'lucide-react'
import glossaryData from '../../data/glossary.json'
import type { GlossaryEntry } from '../../types/glossary'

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
      <div>
        <div className="flex items-center gap-2 mb-1">
          <BookOpen size={24} className="text-primary" />
          <h1 className="text-2xl font-bold text-slate-900">Glossary (Lug'at)</h1>
        </div>
        <p className="text-sm text-slate-500">Barcha kiberxavfsizlik atamalari bir joyda</p>
      </div>

      {/* Search */}
      <div className="relative">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          value={search}
          onChange={e => { setSearch(e.target.value); setActiveLetter(null) }}
          placeholder="Termin qidiring..."
          className="w-full pl-9 pr-4 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-light"
        />
      </div>

      {/* Alphabet filter */}
      <div className="flex flex-wrap gap-1">
        <button
          onClick={() => setActiveLetter(null)}
          className={`px-2 py-1 text-xs rounded font-medium transition-colors ${
            !activeLetter ? 'bg-primary text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
          }`}
        >
          Hammasi
        </button>
        {alphabet.map(letter => (
          <button
            key={letter}
            onClick={() => { setActiveLetter(letter === activeLetter ? null : letter); setSearch('') }}
            className={`px-2 py-1 text-xs rounded font-medium transition-colors ${
              activeLetter === letter ? 'bg-primary text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            {letter}
          </button>
        ))}
      </div>

      {/* Entries */}
      <div className="space-y-4">
        {filtered.length === 0 && (
          <p className="text-sm text-slate-500 text-center py-8">Hech narsa topilmadi</p>
        )}
        {filtered.map(entry => (
          <div key={entry.id} className="bg-white border border-slate-200 rounded-xl p-5">
            <h3 className="font-mono text-lg font-bold text-primary">{entry.term}</h3>
            <p className="text-slate-700 mt-2">{entry.uzbekDefinition}</p>
            <div className="mt-3 grid gap-2 text-sm">
              <p><span className="font-semibold text-slate-600">Analogiya:</span> {entry.analogy}</p>
              <p><span className="font-semibold text-slate-600">Qachon ishlatiladi:</span> {entry.whenUsed}</p>
              <p><span className="font-semibold text-slate-600">Ehtiyot bo'ling:</span> {entry.pitfalls}</p>
            </div>
            {entry.relatedLessonIds.length > 0 && (
              <div className="mt-3 flex items-center gap-2 flex-wrap">
                <span className="text-xs text-slate-500">Bog'liq darslar:</span>
                {entry.relatedLessonIds.map(lid => (
                  <Link
                    key={lid}
                    to={`/lesson/${lid}`}
                    className="text-xs bg-blue-50 text-primary-light px-2 py-0.5 rounded hover:underline"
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
