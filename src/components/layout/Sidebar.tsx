import { NavLink } from 'react-router-dom'
import { BookOpen, FlaskConical, ChevronDown, ChevronRight, Shield, AlertTriangle } from 'lucide-react'
import { useState } from 'react'

const incidentPages = [
  { path: '/incident-uz/overview', label: 'Voqea qisqacha' },
  { path: '/incident-uz/timeline', label: 'Xronologiya' },
  { path: '/incident-uz/how-it-happens', label: 'Sabab yo\'nalishlari' },
  { path: '/incident-uz/leadership', label: 'Rahbariyat va jarayon' },
  { path: '/incident-uz/sim-logs', label: 'Sim 1: Loglar' },
  { path: '/incident-uz/sim-export', label: 'Sim 2: Eksport' },
  { path: '/incident-uz/quiz', label: 'Yakuniy test' },
]

interface SidebarProps {
  onNavigate?: () => void
}

export default function Sidebar({ onNavigate }: SidebarProps) {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({
    'incident-uz': true,
  })

  const toggleSection = (id: string) => {
    setExpanded(prev => ({ ...prev, [id]: !prev[id] }))
  }

  return (
    <nav className="h-full w-full overflow-y-auto" style={{
      background: 'linear-gradient(180deg, var(--sidebar-start) 0%, var(--sidebar-end) 100%)',
      borderRight: '1px solid rgba(148, 163, 184, 0.06)',
    }}>
      {/* Logo / Title */}
      <div className="p-5 border-b border-white/[0.06]">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-gradient-to-br from-indigo-500 to-blue-600 rounded-xl flex items-center justify-center relative overflow-hidden shrink-0 ring-2 ring-indigo-500/20"
            style={{ boxShadow: '0 4px 16px rgba(99,102,241,0.35)' }}
          >
            <div className="absolute inset-0 bg-gradient-to-b from-white/25 to-transparent rounded-xl" />
            <Shield size={18} className="text-white relative z-10 drop-shadow-sm" />
          </div>
          <div>
            <h1 className="text-base font-bold text-white leading-tight tracking-tight">Kiberxavfsizlik</h1>
            <p className="text-[11px] text-slate-400/80 mt-0.5 font-medium">Boshlang'ich daraja</p>
          </div>
        </div>
      </div>

      {/* Incident section */}
      <div className="py-3">
        <button
          onClick={() => toggleSection('incident-uz')}
          className="w-full flex items-center gap-2 px-5 py-2 text-[10px] font-bold text-rose-400 uppercase tracking-[0.12em] hover:text-rose-300 transition-colors duration-200"
        >
          {expanded['incident-uz'] ? <ChevronDown size={12} /> : <ChevronRight size={12} />}
          <AlertTriangle size={12} />
          <span className="truncate">Real voqea: Ma'lumotlar sizishi</span>
        </button>
        {expanded['incident-uz'] && (
          <div className="mt-1 space-y-0.5">
            {incidentPages.map(page => (
              <NavLink
                key={page.path}
                to={page.path}
                onClick={onNavigate}
                className={({ isActive }) =>
                  `flex items-center gap-2.5 px-5 py-2 text-[13px] transition-all duration-200 border-l-[3px] mx-1 rounded-r-lg ${
                    isActive
                      ? 'border-l-rose-400 bg-rose-500/10 text-white font-medium shadow-[inset_0_0_20px_rgba(248,113,113,0.05)]'
                      : 'border-l-transparent text-slate-400 hover:bg-white/[0.03] hover:text-slate-200'
                  }`
                }
              >
                <div className="w-1.5 h-1.5 rounded-full bg-current opacity-40 shrink-0" />
                <span className="truncate">{page.label}</span>
              </NavLink>
            ))}
          </div>
        )}
      </div>

      {/* Bottom nav */}
      <div className="border-t border-white/[0.06] py-3">
        <NavLink
          to="/glossary"
          onClick={onNavigate}
          className={({ isActive }) =>
            `flex items-center gap-2.5 px-5 py-2.5 text-[13px] transition-all duration-200 border-l-[3px] mx-1 rounded-r-lg ${
              isActive
                ? 'border-l-indigo-400 bg-indigo-500/10 text-white font-medium shadow-[inset_0_0_20px_rgba(99,102,241,0.05)]'
                : 'border-l-transparent text-slate-400 hover:bg-white/[0.03] hover:text-slate-200'
            }`
          }
        >
          <BookOpen size={16} />
          Glossary (Lug'at)
        </NavLink>
        <NavLink
          to="/simulations"
          onClick={onNavigate}
          className={({ isActive }) =>
            `flex items-center gap-2.5 px-5 py-2.5 text-[13px] transition-all duration-200 border-l-[3px] mx-1 rounded-r-lg ${
              isActive
                ? 'border-l-indigo-400 bg-indigo-500/10 text-white font-medium shadow-[inset_0_0_20px_rgba(99,102,241,0.05)]'
                : 'border-l-transparent text-slate-400 hover:bg-white/[0.03] hover:text-slate-200'
            }`
          }
        >
          <FlaskConical size={16} />
          Simulyatsiyalar
        </NavLink>
      </div>

      {/* Decorative bottom gradient */}
      <div className="mt-auto px-5 py-4">
        <div className="h-px bg-gradient-to-r from-transparent via-indigo-500/20 to-transparent" />
      </div>
    </nav>
  )
}
