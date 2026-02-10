import { useState } from 'react'
import { Network, CheckCircle2, XCircle } from 'lucide-react'

interface SecurityComponent {
  id: string
  name: string
  description: string
  correctZone: string
}

interface Zone {
  id: string
  name: string
  color: string
  borderColor: string
}

const zones: Zone[] = [
  { id: 'edge', name: 'Edge (Tashqi chegara)', color: 'bg-red-50', borderColor: 'border-red-300' },
  { id: 'dmz', name: 'DMZ (Demilitarizatsiya zonasi)', color: 'bg-amber-50', borderColor: 'border-amber-300' },
  { id: 'internal', name: 'Internal (Ichki tarmoq)', color: 'bg-blue-50', borderColor: 'border-blue-300' },
  { id: 'data', name: 'Data (Ma\'lumotlar zonasi)', color: 'bg-green-50', borderColor: 'border-green-300' },
]

const components: SecurityComponent[] = [
  { id: 'firewall', name: 'Firewall', description: 'Tarmoq trafikini filtrlaydi', correctZone: 'edge' },
  { id: 'waf', name: 'WAF', description: 'Web ilovalarni himoyalaydi', correctZone: 'dmz' },
  { id: 'rate-limit', name: 'Rate Limiting', description: 'So\'rovlar tezligini cheklaydi', correctZone: 'edge' },
  { id: 'mfa', name: 'MFA', description: 'Ikki omilli autentifikatsiya', correctZone: 'internal' },
  { id: 'rbac', name: 'RBAC', description: 'Rolga asoslangan ruxsat', correctZone: 'internal' },
  { id: 'audit', name: 'Audit Logs', description: 'Barcha harakatlarni qayd etish', correctZone: 'data' },
  { id: 'encryption', name: 'Encryption', description: 'Ma\'lumotlarni shifrlash', correctZone: 'data' },
  { id: 'ids', name: 'IDS/IPS', description: 'Hujumlarni aniqlash tizimi', correctZone: 'dmz' },
]

type Placement = { componentId: string; zoneId: string }

export default function ArchitectureChallenge() {
  const [placements, setPlacements] = useState<Placement[]>([])
  const [dragging, setDragging] = useState<string | null>(null)
  const [feedback, setFeedback] = useState<Record<string, 'correct' | 'wrong'>>({})

  const placedIds = placements.map(p => p.componentId)
  const unplaced = components.filter(c => !placedIds.includes(c.id))

  const handleDrop = (zoneId: string) => {
    if (!dragging) return
    const comp = components.find(c => c.id === dragging)
    if (!comp) return

    const isCorrect = comp.correctZone === zoneId

    if (isCorrect) {
      setPlacements(prev => [...prev.filter(p => p.componentId !== dragging), { componentId: dragging, zoneId }])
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

  const allPlaced = placements.length === components.length

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
          <Network size={24} className="text-purple-600" />
          Arxitektura muammosi
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Xavfsizlik komponentlarini to'g'ri tarmoq zonasiga sudrab tashlang
        </p>
      </div>

      {allPlaced && (
        <div className="bg-green-50 border border-green-200 rounded-xl p-4 flex items-center gap-3">
          <CheckCircle2 size={20} className="text-green-500" />
          <div>
            <p className="font-semibold text-green-700">Barcha komponentlar to'g'ri joylashtirildi!</p>
            <p className="text-sm text-green-600">Siz xavfsiz arxitekturani to'g'ri tuzganingiz.</p>
          </div>
        </div>
      )}

      {/* Architecture zones */}
      <div className="space-y-3">
        {zones.map(zone => {
          const zonePlacements = placements.filter(p => p.zoneId === zone.id)
          return (
            <div
              key={zone.id}
              onDragOver={e => e.preventDefault()}
              onDrop={() => handleDrop(zone.id)}
              className={`${zone.color} border-2 ${zone.borderColor} ${
                dragging ? 'border-dashed' : ''
              } rounded-xl p-4 min-h-[80px] transition-colors`}
            >
              <h3 className="text-sm font-semibold text-slate-700 mb-2">{zone.name}</h3>
              <div className="flex flex-wrap gap-2">
                {zonePlacements.map(p => {
                  const comp = components.find(c => c.id === p.componentId)
                  return comp ? (
                    <span key={comp.id} className="bg-white border border-green-300 text-sm px-3 py-1 rounded-full shadow-sm flex items-center gap-1">
                      <CheckCircle2 size={12} className="text-green-500" />
                      {comp.name}
                    </span>
                  ) : null
                })}
                {zonePlacements.length === 0 && (
                  <span className="text-xs text-slate-400 italic">Komponentlarni bu yerga tashlang</span>
                )}
              </div>
            </div>
          )
        })}
      </div>

      {/* Available components */}
      <div className="bg-white border border-slate-200 rounded-xl p-5">
        <h3 className="text-sm font-semibold text-slate-700 mb-3">Xavfsizlik komponentlari (sudrab tashlang):</h3>
        <div className="grid gap-2 sm:grid-cols-2">
          {unplaced.map(comp => (
            <div
              key={comp.id}
              draggable
              onDragStart={() => setDragging(comp.id)}
              className={`p-3 rounded-lg border-2 cursor-grab active:cursor-grabbing transition-all ${
                feedback[comp.id] === 'wrong'
                  ? 'border-red-400 bg-red-50 animate-pulse'
                  : 'border-slate-200 bg-slate-50 hover:border-purple-300'
              }`}
            >
              <p className="text-sm font-semibold text-slate-800">{comp.name}</p>
              <p className="text-xs text-slate-500">{comp.description}</p>
              {feedback[comp.id] === 'wrong' && (
                <p className="text-xs text-red-600 mt-1 flex items-center gap-1">
                  <XCircle size={12} /> Noto'g'ri zona! Qayta urinib ko'ring.
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
