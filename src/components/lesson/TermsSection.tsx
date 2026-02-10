import { Link } from 'react-router-dom'
import { Tag } from 'lucide-react'
import type { Term } from '../../types/lesson'
import SectionCard from '../ui/SectionCard'

export default function TermsSection({ terms }: { terms: Term[] }) {
  return (
    <SectionCard
      icon={Tag}
      label="Terminlar"
      accentColor="purple"
      rightAction={
        <Link to="/glossary" className="text-xs text-accent-hover hover:text-accent transition-colors">
          To'liq lug'at &rarr;
        </Link>
      }
    >
      <div className="grid gap-3">
        {terms.map(term => (
          <div key={term.id} className="bg-surface/50 border border-glass-border rounded-xl p-4 transition-all duration-200 hover:border-glass-border-hover">
            <div className="flex items-baseline gap-2 mb-2">
              <span className="font-mono text-sm font-bold text-accent">{term.english}</span>
              <span className="text-text-muted">&mdash;</span>
              <span className="text-sm font-semibold text-text-primary">{term.uzbek}</span>
            </div>
            <p className="text-sm text-text-secondary mb-2">{term.definition}</p>
            <div className="space-y-1">
              <p className="text-xs text-text-muted">
                <span className="font-semibold text-success">Misol:</span> {term.lifeExample}
              </p>
              <p className="text-xs text-text-muted">
                <span className="font-semibold text-danger">Xato:</span> {term.commonMistake}
              </p>
            </div>
          </div>
        ))}
      </div>
    </SectionCard>
  )
}
