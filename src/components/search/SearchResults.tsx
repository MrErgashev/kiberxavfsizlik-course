import { useSearchParams, Link } from 'react-router-dom'
import { useMemo } from 'react'
import { Search, BookOpen, FileText } from 'lucide-react'
import { fuse } from '../../lib/search'

export default function SearchResults() {
  const [searchParams] = useSearchParams()
  const query = searchParams.get('q') || ''

  const results = useMemo(() => {
    if (!query.trim()) return []
    return fuse.search(query.trim()).slice(0, 20)
  }, [query])

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-2 mb-1">
          <Search size={24} className="text-primary" />
          <h1 className="text-2xl font-bold text-slate-900">Qidiruv natijalari</h1>
        </div>
        <p className="text-sm text-slate-500">
          "{query}" uchun {results.length} ta natija topildi
        </p>
      </div>

      {results.length === 0 && query.trim() && (
        <p className="text-slate-500 text-center py-8">Hech narsa topilmadi. Boshqa so'z bilan qidirib ko'ring.</p>
      )}

      <div className="space-y-3">
        {results.map(({ item }) => (
          <Link
            key={`${item.type}-${item.id}`}
            to={item.type === 'lesson' ? `/lesson/${item.id}` : '/glossary'}
            className="block bg-white border border-slate-200 rounded-lg p-4 hover:border-primary-light transition-colors"
          >
            <div className="flex items-center gap-2 mb-1">
              {item.type === 'lesson'
                ? <FileText size={14} className="text-primary-light" />
                : <BookOpen size={14} className="text-green-600" />
              }
              <span className="text-xs font-medium text-slate-500 uppercase">
                {item.type === 'lesson' ? 'Dars' : 'Lug\'at'}
              </span>
            </div>
            <h3 className="font-semibold text-slate-800">{item.title}</h3>
            <p className="text-sm text-slate-500 mt-1 line-clamp-2">{item.content}</p>
          </Link>
        ))}
      </div>
    </div>
  )
}
