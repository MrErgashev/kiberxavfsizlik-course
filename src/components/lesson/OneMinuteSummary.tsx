import { Clock } from 'lucide-react'

export default function OneMinuteSummary({ text }: { text: string }) {
  return (
    <div className="bg-green-50 border border-green-200 rounded-xl p-5">
      <div className="flex items-center gap-2 mb-3">
        <Clock size={18} className="text-green-600" />
        <h3 className="text-sm font-semibold text-green-700 uppercase tracking-wide">1 daqiqa xulosa</h3>
      </div>
      <p className="text-slate-700 leading-relaxed">{text}</p>
    </div>
  )
}
