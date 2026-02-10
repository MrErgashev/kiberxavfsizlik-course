import { Link } from 'react-router-dom'
import { Tag } from 'lucide-react'
import type { Term } from '../../types/lesson'

export default function TermsSection({ terms }: { terms: Term[] }) {
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-5">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Tag size={18} className="text-slate-600" />
          <h3 className="text-sm font-semibold text-slate-700 uppercase tracking-wide">Terminlar</h3>
        </div>
        <Link to="/glossary" className="text-xs text-primary-light hover:underline">
          To'liq lug'at →
        </Link>
      </div>
      <div className="grid gap-3">
        {terms.map(term => (
          <div key={term.id} className="bg-slate-50 rounded-lg p-4">
            <div className="flex items-baseline gap-2 mb-2">
              <span className="font-mono text-sm font-bold text-primary">{term.english}</span>
              <span className="text-slate-400">—</span>
              <span className="text-sm font-semibold text-slate-700">{term.uzbek}</span>
            </div>
            <p className="text-sm text-slate-600 mb-2">{term.definition}</p>
            <div className="space-y-1">
              <p className="text-xs text-slate-500">
                <span className="font-semibold text-green-700">Misol:</span> {term.lifeExample}
              </p>
              <p className="text-xs text-slate-500">
                <span className="font-semibold text-red-600">Xato:</span> {term.commonMistake}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
