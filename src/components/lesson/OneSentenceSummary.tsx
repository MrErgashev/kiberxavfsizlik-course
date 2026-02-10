import { Lightbulb } from 'lucide-react'

export default function OneSentenceSummary({ text }: { text: string }) {
  return (
    <div className="bg-blue-50 border-l-4 border-blue-500 rounded-r-xl p-4 flex items-start gap-3">
      <Lightbulb size={20} className="text-blue-500 shrink-0 mt-0.5" />
      <div>
        <p className="text-xs font-semibold text-blue-700 uppercase tracking-wide">1 jumlada</p>
        <p className="text-slate-800 mt-1 font-medium">{text}</p>
      </div>
    </div>
  )
}
