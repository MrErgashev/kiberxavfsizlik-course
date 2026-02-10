import { NavLink } from 'react-router-dom'
import { BookOpen, FlaskConical, ChevronDown, ChevronRight, CheckCircle2, Circle, Shield, AlertTriangle } from 'lucide-react'
import { useState } from 'react'
import sectionsData from '../../data/sections.json'
import lessonsData from '../../data/lessons.json'
import { useProgress } from '../../context/ProgressContext'
import type { Lesson } from '../../types/lesson'

const lessons = lessonsData as Lesson[]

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
  const { isCompleted } = useProgress()
  const [expanded, setExpanded] = useState<Record<string, boolean>>({
    ...Object.fromEntries(sectionsData.map(s => [s.id, true])),
    'incident-uz': true,
  })

  const toggleSection = (id: string) => {
    setExpanded(prev => ({ ...prev, [id]: !prev[id] }))
  }

  return (
    <nav className="h-full overflow-y-auto" style={{ background: 'linear-gradient(to bottom, var(--sidebar-start), var(--sidebar-end))' }}>
      {/* Logo / Title */}
      <div className="p-5 border-b border-white/[0.06]">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-gradient-to-br from-blue-500 to-blue-700 rounded-xl flex items-center justify-center relative overflow-hidden shrink-0"
            style={{ boxShadow: '0 4px 14px rgba(59,130,246,0.3)' }}
          >
            <div className="absolute inset-0 bg-gradient-to-b from-white/20 to-transparent rounded-xl" />
            <Shield size={18} className="text-white relative z-10" />
          </div>
          <div>
            <h1 className="text-base font-bold text-white leading-tight">Kiberxavfsizlik</h1>
            <p className="text-[11px] text-slate-400 mt-0.5">Boshlang'ich daraja</p>
          </div>
        </div>
      </div>

      {/* Sections */}
      <div className="py-2">
        {sectionsData.map(section => (
          <div key={section.id}>
            <button
              onClick={() => toggleSection(section.id)}
              className="w-full flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-slate-400 uppercase tracking-wider hover:text-slate-300 transition-colors"
            >
              {expanded[section.id] ? <ChevronDown size={12} /> : <ChevronRight size={12} />}
              {section.title}
            </button>
            {expanded[section.id] && (
              <div>
                {section.lessonIds.map(lid => {
                  const lesson = lessons.find(l => l.id === lid)
                  if (!lesson) return null
                  const completed = isCompleted(lid)
                  return (
                    <NavLink
                      key={lid}
                      to={`/lesson/${lid}`}
                      onClick={onNavigate}
                      className={({ isActive }) =>
                        `flex items-center gap-2.5 px-5 py-2 text-sm transition-all duration-150 border-l-[3px] ${
                          isActive
                            ? 'border-l-accent bg-accent/10 text-white font-medium'
                            : 'border-l-transparent text-slate-400 hover:bg-white/[0.04] hover:text-slate-200'
                        }`
                      }
                    >
                      {completed
                        ? <CheckCircle2 size={14} className="text-success shrink-0" />
                        : <Circle size={14} className="text-slate-600 shrink-0" />
                      }
                      <span className="truncate">{lesson.slideNumber}. {lesson.title}</span>
                    </NavLink>
                  )
                })}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Incident section */}
      <div className="border-t border-white/[0.06] py-2">
        <button
          onClick={() => toggleSection('incident-uz')}
          className="w-full flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-red-400 uppercase tracking-wider hover:text-red-300 transition-colors"
        >
          {expanded['incident-uz'] ? <ChevronDown size={12} /> : <ChevronRight size={12} />}
          <AlertTriangle size={12} />
          <span className="truncate">Real voqea: Ma'lumotlar sizishi</span>
        </button>
        {expanded['incident-uz'] && (
          <div>
            {incidentPages.map(page => (
              <NavLink
                key={page.path}
                to={page.path}
                onClick={onNavigate}
                className={({ isActive }) =>
                  `flex items-center gap-2.5 px-5 py-2 text-sm transition-all duration-150 border-l-[3px] ${
                    isActive
                      ? 'border-l-red-500 bg-red-500/10 text-white font-medium'
                      : 'border-l-transparent text-slate-400 hover:bg-white/[0.04] hover:text-slate-200'
                  }`
                }
              >
                <Circle size={14} className="text-slate-600 shrink-0" />
                <span className="truncate">{page.label}</span>
              </NavLink>
            ))}
          </div>
        )}
      </div>

      {/* Bottom nav */}
      <div className="border-t border-white/[0.06] py-2">
        <NavLink
          to="/glossary"
          onClick={onNavigate}
          className={({ isActive }) =>
            `flex items-center gap-2.5 px-5 py-2.5 text-sm transition-all duration-150 border-l-[3px] ${
              isActive
                ? 'border-l-accent bg-accent/10 text-white font-medium'
                : 'border-l-transparent text-slate-400 hover:bg-white/[0.04] hover:text-slate-200'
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
            `flex items-center gap-2.5 px-5 py-2.5 text-sm transition-all duration-150 border-l-[3px] ${
              isActive
                ? 'border-l-accent bg-accent/10 text-white font-medium'
                : 'border-l-transparent text-slate-400 hover:bg-white/[0.04] hover:text-slate-200'
            }`
          }
        >
          <FlaskConical size={16} />
          Simulyatsiyalar
        </NavLink>
      </div>
    </nav>
  )
}
