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
        <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-emerald-700 rounded-xl flex items-center justify-center relative overflow-hidden shrink-0"
          style={{ boxShadow: '0 4px 14px rgba(16,185,129,0.4)' }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-white/20 to-transparent rounded-xl" />
          <Icon size={20} className="text-white relative z-10" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-text-primary tracking-tight">{title}</h1>
          {description && <p className="text-sm text-text-muted mt-0.5">{description}</p>}
        </div>
      </div>

      {/* Terminal-style wrapper */}
      <div className="bg-[#0d1117] border border-[rgba(148,163,184,0.1)] rounded-2xl overflow-hidden">
        {/* Terminal bar */}
        <div className="flex items-center gap-2 px-4 py-3 border-b border-[rgba(148,163,184,0.1)]">
          <div className="w-3 h-3 rounded-full bg-red-500/80" />
          <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
          <div className="w-3 h-3 rounded-full bg-green-500/80" />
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
