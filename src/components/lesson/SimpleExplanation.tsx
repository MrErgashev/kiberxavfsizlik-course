import { BookOpen } from 'lucide-react'

export default function SimpleExplanation({ text }: { text: string }) {
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-5">
      <div className="flex items-center gap-2 mb-3">
        <BookOpen size={18} className="text-slate-600" />
        <h3 className="text-sm font-semibold text-slate-700 uppercase tracking-wide">Oddiy tushuntirish</h3>
      </div>
      <p className="text-slate-700 leading-relaxed">{text}</p>
    </div>
  )
}
