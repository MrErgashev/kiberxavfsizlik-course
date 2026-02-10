import type { ReactNode } from 'react'
import type { LucideIcon } from 'lucide-react'

interface LabPanelProps {
  title: string
  icon: LucideIcon
  description?: string
  children: ReactNode
}

export default function LabPanel({ title, icon: Icon, description, children }: LabPanelProps) {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-gradient-to-br from-emerald-400 to-teal-600 rounded-xl flex items-center justify-center relative overflow-hidden shrink-0 ring-4 ring-emerald-400/20"
          style={{ boxShadow: '0 4px 16px rgba(52,211,153,0.4)' }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-white/25 to-transparent rounded-xl" />
          <Icon size={20} className="text-white relative z-10 drop-shadow-sm" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-text-primary tracking-tight">{title}</h1>
          {description && <p className="text-sm text-text-muted mt-0.5">{description}</p>}
        </div>
      </div>

      {/* Terminal-style wrapper */}
      <div className="glass-card rounded-2xl overflow-hidden" style={{ background: 'rgba(7, 11, 20, 0.8)' }}>
        {/* Terminal bar */}
        <div className="flex items-center gap-2 px-4 py-3 border-b border-white/[0.06]">
          <div className="w-3 h-3 rounded-full bg-rose-400/80 shadow-[0_0_6px_rgba(248,113,113,0.3)]" />
          <div className="w-3 h-3 rounded-full bg-amber-400/80 shadow-[0_0_6px_rgba(251,191,36,0.3)]" />
          <div className="w-3 h-3 rounded-full bg-emerald-400/80 shadow-[0_0_6px_rgba(52,211,153,0.3)]" />
          <span className="ml-2 text-xs font-mono text-slate-500">{title}</span>
        </div>

        {/* Content */}
        <div className="p-5">
          {children}
        </div>
      </div>
    </div>
  )
}
