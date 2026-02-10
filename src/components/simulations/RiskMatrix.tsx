import { useState } from 'react'
import { Grid3X3, CheckCircle2, XCircle } from 'lucide-react'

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
    description: 'Xodim parolini "123456" qo\'ygan',
    correctLikelihood: 'high',
    correctImpact: 'high',
    explanation: 'Zaif parollar eng ko\'p uchraydigan muammo va katta zararli oqibatlarga olib keladi.',
  },
  {
    id: 'r2',
    description: 'Server xonasida suv toshishi',
    correctLikelihood: 'low',
    correctImpact: 'high',
    explanation: 'Kam uchraydi, lekin sodir bo\'lsa juda katta zarar keltiradi.',
  },
  {
    id: 'r3',
    description: 'Xodim noto\'g\'ri emailga fayl yubordi',
    correctLikelihood: 'medium',
    correctImpact: 'medium',
    explanation: 'Inson xatosi tez-tez uchraydi, ta\'siri ma\'lumot turiga bog\'liq.',
  },
  {
    id: 'r4',
    description: 'DDoS hujumi saytni to\'xtatdi',
    correctLikelihood: 'medium',
    correctImpact: 'high',
    explanation: 'O\'rtacha ehtimollik, lekin biznesga katta zarar yetkazadi.',
  },
  {
    id: 'r5',
    description: 'USB flesh-diskda virus bor',
    correctLikelihood: 'medium',
    correctImpact: 'low',
    explanation: 'Hali ham uchraydi, lekin zamonaviy antivirus ko\'pincha bloklaydi.',
  },
  {
    id: 'r6',
    description: 'Printer xatolik berdi',
    correctLikelihood: 'high',
    correctImpact: 'low',
    explanation: 'Tez-tez sodir bo\'ladi, lekin xavfsizlikka deyarli ta\'sir qilmaydi.',
  },
]

const levels = ['low', 'medium', 'high'] as const
const levelLabels = { low: 'Past', medium: "O'rta", high: 'Yuqori' }
const cellColors: Record<string, string> = {
  'low-low': 'bg-green-100',
  'low-medium': 'bg-green-200',
  'low-high': 'bg-yellow-100',
  'medium-low': 'bg-green-200',
  'medium-medium': 'bg-yellow-200',
  'medium-high': 'bg-orange-200',
  'high-low': 'bg-yellow-100',
  'high-medium': 'bg-orange-200',
  'high-high': 'bg-red-200',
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
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
          <Grid3X3 size={24} className="text-amber-600" />
          Risk matritsasi (3x3)
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Har bir xavf stsenariyasini to'g'ri katakchaga sudrab tashlang
        </p>
      </div>

      {allCorrect && (
        <div className="bg-green-50 border border-green-200 rounded-xl p-4 flex items-center gap-3">
          <CheckCircle2 size={20} className="text-green-500" />
          <p className="font-semibold text-green-700">Barcha stsenariyalar to'g'ri joylashtirildi!</p>
        </div>
      )}

      {/* Matrix grid */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 overflow-x-auto">
        <div className="min-w-[400px]">
          {/* Header */}
          <div className="grid grid-cols-4 gap-1 mb-1">
            <div className="text-xs text-center text-slate-500 p-2">
              Ehtimollik ↓ / Ta'sir →
            </div>
            {levels.map(impact => (
              <div key={impact} className="text-xs text-center font-semibold text-slate-600 p-2">
                {levelLabels[impact]}
              </div>
            ))}
          </div>

          {/* Rows */}
          {[...levels].reverse().map(likelihood => (
            <div key={likelihood} className="grid grid-cols-4 gap-1 mb-1">
              <div className="text-xs font-semibold text-slate-600 p-2 flex items-center justify-center">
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
                      dragging ? 'border-slate-300' : ''
                    } transition-colors`}
                  >
                    {cellPlacements.map(cp => {
                      const s = scenarios.find(sc => sc.id === cp.scenarioId)
                      return s ? (
                        <div key={s.id} className="text-xs bg-white rounded p-1 mb-1 shadow-sm border border-green-300">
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
      <div className="bg-white border border-slate-200 rounded-xl p-5">
        <h3 className="text-sm font-semibold text-slate-700 mb-3">Stsenariyalar (sudrab tashlang):</h3>
        <div className="grid gap-2 sm:grid-cols-2">
          {unplaced.map(s => (
            <div
              key={s.id}
              draggable
              onDragStart={() => handleDragStart(s.id)}
              className={`p-3 rounded-lg border-2 cursor-grab active:cursor-grabbing text-sm transition-all ${
                feedback[s.id] === 'wrong'
                  ? 'border-red-400 bg-red-50 animate-pulse'
                  : 'border-slate-200 bg-slate-50 hover:border-primary-light'
              }`}
            >
              {s.description}
              {feedback[s.id] === 'wrong' && (
                <p className="text-xs text-red-600 mt-1 flex items-center gap-1">
                  <XCircle size={12} /> Noto'g'ri! Qayta urinib ko'ring.
                </p>
              )}
            </div>
          ))}
          {unplaced.length === 0 && !allCorrect && (
            <p className="text-sm text-slate-400">Barcha stsenariyalar joylashtirilgan</p>
          )}
        </div>
      </div>

      {/* Explanations after completion */}
      {allCorrect && (
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <h3 className="text-sm font-semibold text-slate-700 mb-3">Tushuntirishlar:</h3>
          <div className="space-y-2">
            {scenarios.map(s => (
              <div key={s.id} className="text-sm">
                <span className="font-medium text-slate-800">{s.description}:</span>{' '}
                <span className="text-slate-600">{s.explanation}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
