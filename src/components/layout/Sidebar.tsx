import { NavLink } from 'react-router-dom'
import { BookOpen, FlaskConical, ChevronDown, ChevronRight, CheckCircle2, Circle } from 'lucide-react'
import { useState } from 'react'
import sectionsData from '../../data/sections.json'
import lessonsData from '../../data/lessons.json'
import { useProgress } from '../../context/ProgressContext'
import type { Lesson } from '../../types/lesson'

const lessons = lessonsData as Lesson[]

interface SidebarProps {
  onNavigate?: () => void
}

export default function Sidebar({ onNavigate }: SidebarProps) {
  const { isCompleted } = useProgress()
  const [expanded, setExpanded] = useState<Record<string, boolean>>(
    Object.fromEntries(sectionsData.map(s => [s.id, true]))
  )

  const toggleSection = (id: string) => {
    setExpanded(prev => ({ ...prev, [id]: !prev[id] }))
  }

  return (
    <nav className="h-full overflow-y-auto bg-sidebar-bg text-sidebar-text">
      <div className="p-4 border-b border-slate-700">
        <h1 className="text-lg font-bold text-white">Kiberxavfsizlik Kursi</h1>
        <p className="text-xs text-slate-400 mt-1">Boshlang'ich daraja</p>
      </div>

      <div className="py-2">
        {sectionsData.map(section => (
          <div key={section.id}>
            <button
              onClick={() => toggleSection(section.id)}
              className="w-full flex items-center gap-2 px-4 py-2 text-sm font-semibold text-slate-300 hover:bg-sidebar-hover transition-colors"
            >
              {expanded[section.id] ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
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
                        `flex items-center gap-2 px-6 py-2 text-sm transition-colors ${
                          isActive
                            ? 'bg-sidebar-active text-white font-medium'
                            : 'text-slate-400 hover:bg-sidebar-hover hover:text-white'
                        }`
                      }
                    >
                      {completed
                        ? <CheckCircle2 size={14} className="text-green-400 shrink-0" />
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

      <div className="border-t border-slate-700 py-2">
        <NavLink
          to="/glossary"
          onClick={onNavigate}
          className={({ isActive }) =>
            `flex items-center gap-2 px-4 py-2 text-sm transition-colors ${
              isActive ? 'bg-sidebar-active text-white' : 'text-slate-400 hover:bg-sidebar-hover hover:text-white'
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
            `flex items-center gap-2 px-4 py-2 text-sm transition-colors ${
              isActive ? 'bg-sidebar-active text-white' : 'text-slate-400 hover:bg-sidebar-hover hover:text-white'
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
