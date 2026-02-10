import { Theater } from 'lucide-react'

export default function RealLifeScenario({ text }: { text: string }) {
  return (
    <div className="bg-amber-50 border border-amber-200 rounded-xl p-5">
      <div className="flex items-center gap-2 mb-3">
        <Theater size={18} className="text-amber-600" />
        <h3 className="text-sm font-semibold text-amber-700 uppercase tracking-wide">Hayotiy misol</h3>
      </div>
      <p className="text-slate-700 leading-relaxed italic">{text}</p>
    </div>
  )
}
