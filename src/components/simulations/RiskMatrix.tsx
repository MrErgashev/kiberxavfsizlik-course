import { useState } from 'react'
import { Grid3X3, CheckCircle2, XCircle } from 'lucide-react'
import LabPanel from '../ui/LabPanel'

interface RiskScenario {
  id: string
  description: string
  correctLikelihood: 'low' | 'medium' | 'high'
  correctImpact: 'low' | 'medium' | 'high'
  explanation: string
}

const scenarios: RiskScenario[] = [
  {
    id: 'r1',
    description: 'Parol siyosati: 8 ta belgidan kam parollar, MFA yo\'q, 200 ta xodim',
    correctLikelihood: 'high',
    correctImpact: 'high',
    explanation: 'L=High (zaif parollar osongina buziladi), I=High (200 xodim ma\'lumoti xavf ostida). Kritik risk!',
  },
  {
    id: 'r2',
    description: 'Backup strategiyasi: Har kuni tungi backup, 3-2-1 qoidasi, har hafta test',
    correctLikelihood: 'low',
    correctImpact: 'low',
    explanation: 'L=Low (yaxshi backup jarayoni bor), I=Low (tiklash imkoniyati yuqori). Past risk.',
  },
  {
    id: 'r3',
    description: 'SQL Injection: Foydalanuvchi kiritmalari to\'g\'ridan-to\'g\'ri SQL so\'rovga qo\'shiladi',
    correctLikelihood: 'high',
    correctImpact: 'high',
    explanation: 'L=High (avtomatlashtirilgan asboblar bilan osongina topiladi), I=High (to\'liq DB\'ga kirish). Kritik risk!',
  },
  {
    id: 'r4',
    description: 'Xodim o\'qitish: 95% phishing testidan o\'tgan, har 3 oyda takrorlash',
    correctLikelihood: 'low',
    correctImpact: 'medium',
    explanation: 'L=Low (xodimlar yaxshi o\'qitilgan), I=Medium (xato bo\'lsa o\'rtacha zarar). Past risk.',
  },
  {
    id: 'r5',
    description: 'EOL tizim: 5 yillik CRM, yangilanish yo\'q, 50,000+ mijoz ma\'lumoti, internetga ochiq',
    correctLikelihood: 'high',
    correctImpact: 'high',
    explanation: 'L=High (EOL tizimlar uchun exploit\'lar ommabop), I=High (50K+ mijoz, GDPR jarima). Kritik risk!',
  },
  {
    id: 'r6',
    description: 'VPN bilan masofaviy ishlash: Shifrlangan tunnel, MFA yoqilgan, split tunneling o\'chiq',
    correctLikelihood: 'low',
    correctImpact: 'medium',
    explanation: 'L=Low (kuchli himoya choralari bor), I=Medium (buzilsa ichki tarmoqqa kirish). Past risk.',
  },
]

const levels = ['low', 'medium', 'high'] as const
const levelLabels = { low: 'Past', medium: "O'rta", high: 'Yuqori' }
const cellColors: Record<string, string> = {
  'low-low': 'bg-emerald-500/10',
  'low-medium': 'bg-emerald-500/20',
  'low-high': 'bg-yellow-500/10',
  'medium-low': 'bg-emerald-500/20',
  'medium-medium': 'bg-yellow-500/20',
  'medium-high': 'bg-orange-500/20',
  'high-low': 'bg-yellow-500/10',
  'high-medium': 'bg-orange-500/20',
  'high-high': 'bg-red-500/20',
}

type Placement = { scenarioId: string; likelihood: string; impact: string }

export default function RiskMatrix() {
  const [placements, setPlacements] = useState<Placement[]>([])
  const [dragging, setDragging] = useState<string | null>(null)
  const [feedback, setFeedback] = useState<Record<string, 'correct' | 'wrong'>>({})

  const placedIds = placements.map(p => p.scenarioId)
  const unplaced = scenarios.filter(s => !placedIds.includes(s.id))

  const handleDragStart = (id: string) => {
    setDragging(id)
  }

  const handleDrop = (likelihood: string, impact: string) => {
    if (!dragging) return
    const scenario = scenarios.find(s => s.id === dragging)
    if (!scenario) return

    const isCorrect = scenario.correctLikelihood === likelihood && scenario.correctImpact === impact

    if (isCorrect) {
      setPlacements(prev => [...prev.filter(p => p.scenarioId !== dragging), { scenarioId: dragging, likelihood, impact }])
      setFeedback(prev => ({ ...prev, [dragging]: 'correct' }))
    } else {
      setFeedback(prev => ({ ...prev, [dragging]: 'wrong' }))
      setTimeout(() => {
        setFeedback(prev => {
          const next = { ...prev }
          delete next[dragging!]
          return next
        })
      }, 2000)
    }
    setDragging(null)
  }

  const allCorrect = placements.length === scenarios.length

  return (
    <LabPanel
      title="Risk matritsasi (3x3)"
      icon={Grid3X3}
      description="Har bir xavf stsenariyasini to'g'ri katakchaga sudrab tashlang"
    >
      {allCorrect && (
        <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-4 flex items-center gap-3 mb-6">
          <CheckCircle2 size={20} className="text-emerald-400" />
          <p className="font-semibold text-emerald-400">Barcha stsenariyalar to'g'ri joylashtirildi!</p>
        </div>
      )}

      {/* Matrix grid */}
      <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-5 overflow-x-auto mb-6">
        <div className="min-w-[400px]">
          {/* Header */}
          <div className="grid grid-cols-4 gap-1 mb-1">
            <div className="text-xs text-center text-slate-500 p-2">
              Ehtimollik ↓ / Ta'sir →
            </div>
            {levels.map(impact => (
              <div key={impact} className="text-xs text-center font-semibold text-slate-400 p-2">
                {levelLabels[impact]}
              </div>
            ))}
          </div>

          {/* Rows */}
          {[...levels].reverse().map(likelihood => (
            <div key={likelihood} className="grid grid-cols-4 gap-1 mb-1">
              <div className="text-xs font-semibold text-slate-400 p-2 flex items-center justify-center">
                {levelLabels[likelihood]}
              </div>
              {levels.map(impact => {
                const cellKey = `${likelihood}-${impact}`
                const cellPlacements = placements.filter(
                  p => p.likelihood === likelihood && p.impact === impact
                )
                return (
                  <div
                    key={cellKey}
                    onDragOver={e => e.preventDefault()}
                    onDrop={() => handleDrop(likelihood, impact)}
                    className={`${cellColors[cellKey]} rounded-lg p-2 min-h-[60px] border-2 border-dashed border-transparent ${
                      dragging ? 'border-slate-600' : ''
                    } transition-colors`}
                  >
                    {cellPlacements.map(cp => {
                      const s = scenarios.find(sc => sc.id === cp.scenarioId)
                      return s ? (
                        <div key={s.id} className="text-xs bg-slate-800 rounded p-1 mb-1 border border-emerald-500/30 text-slate-300">
                          {s.description}
                        </div>
                      ) : null
                    })}
                  </div>
                )
              })}
            </div>
          ))}
        </div>
      </div>

      {/* Unplaced scenarios */}
      <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-5 mb-6">
        <h3 className="text-sm font-semibold text-slate-300 mb-3">Stsenariyalar (sudrab tashlang):</h3>
        <div className="grid gap-2 sm:grid-cols-2">
          {unplaced.map(s => (
            <div
              key={s.id}
              draggable
              onDragStart={() => handleDragStart(s.id)}
              className={`p-3 rounded-lg border-2 cursor-grab active:cursor-grabbing text-sm transition-all ${
                feedback[s.id] === 'wrong'
                  ? 'border-red-500/50 bg-red-500/10 animate-pulse text-red-400'
                  : 'border-slate-700 bg-slate-800/50 hover:border-amber-500/40 text-slate-300'
              }`}
            >
              {s.description}
              {feedback[s.id] === 'wrong' && (
                <p className="text-xs text-red-400 mt-1 flex items-center gap-1">
                  <XCircle size={12} /> Noto'g'ri! Qayta urinib ko'ring.
                </p>
              )}
            </div>
          ))}
          {unplaced.length === 0 && !allCorrect && (
            <p className="text-sm text-slate-500">Barcha stsenariyalar joylashtirilgan</p>
          )}
        </div>
      </div>

      {/* Explanations after completion */}
      {allCorrect && (
        <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-5">
          <h3 className="text-sm font-semibold text-slate-300 mb-3">Tushuntirishlar:</h3>
          <div className="space-y-2">
            {scenarios.map(s => (
              <div key={s.id} className="text-sm">
                <span className="font-medium text-slate-300">{s.description}:</span>{' '}
                <span className="text-slate-400">{s.explanation}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </LabPanel>
  )
}
