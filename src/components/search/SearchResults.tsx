import { useSearchParams, Link } from 'react-router-dom'
import { useMemo } from 'react'
import { Search, BookOpen, AlertTriangle } from 'lucide-react'
import { fuse } from '../../lib/search'
import PageHeader from '../ui/PageHeader'
import IconBadge from '../ui/IconBadge'

const getLink = (type: string, id: string) => {
  if (type === 'incident') return id // id is the full path
  return '/glossary'
}

const getTypeLabel = (type: string) => {
  if (type === 'incident') return 'Real voqea'
  return "Lug'at"
}

const getIcon = (type: string) => {
  if (type === 'incident') return AlertTriangle
  return BookOpen
}

const getColor = (type: string): 'green' | 'red' => {
  if (type === 'incident') return 'red'
  return 'green'
}

export default function SearchResults() {
  const [searchParams] = useSearchParams()
  const query = searchParams.get('q') || ''

  const results = useMemo(() => {
    if (!query.trim()) return []
    return fuse.search(query.trim()).slice(0, 20)
  }, [query])

  return (
    <div className="space-y-6">
      <PageHeader
        icon={Search}
        iconColor="blue"
        title="Qidiruv natijalari"
        subtitle={`"${query}" uchun ${results.length} ta natija topildi`}
      />

      {results.length === 0 && query.trim() && (
        <p className="text-text-muted text-center py-8">Hech narsa topilmadi. Boshqa so'z bilan qidirib ko'ring.</p>
      )}

      <div className="space-y-3">
        {results.map(({ item }) => (
          <Link
            key={`${item.type}-${item.id}`}
            to={getLink(item.type, item.id)}
            className="block relative overflow-hidden bg-glass-bg border border-glass-border rounded-2xl p-4 transition-all duration-200 hover:border-glass-border-hover hover:-translate-y-0.5 hover:shadow-[0_12px_40px_rgba(0,0,0,0.14)]"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-accent/5 via-transparent to-transparent opacity-0 hover-parent:opacity-100 transition-opacity pointer-events-none" />
            <div className="flex items-center gap-3">
              <IconBadge
                icon={getIcon(item.type)}
                size="sm"
                color={getColor(item.type)}
              />
              <div className="flex-1 min-w-0">
                <span className="text-xs font-medium text-text-muted uppercase tracking-wide">
                  {getTypeLabel(item.type)}
                </span>
                <h3 className="font-semibold text-text-primary">{item.title}</h3>
                <p className="text-sm text-text-secondary mt-1 line-clamp-2">{item.content}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
