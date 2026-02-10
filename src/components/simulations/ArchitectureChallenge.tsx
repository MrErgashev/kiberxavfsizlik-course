import { useState } from 'react'
import { Network, CheckCircle2, XCircle } from 'lucide-react'
import LabPanel from '../ui/LabPanel'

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
  { id: 'edge', name: 'Tarmoq cheti (Edge / Internet kirish nuqtasi)', color: 'bg-red-500/10', borderColor: 'border-red-500/30' },
  { id: 'login', name: 'Login (Foydalanuvchi kirish sahifasi)', color: 'bg-amber-500/10', borderColor: 'border-amber-500/30' },
  { id: 'api', name: 'API (Backend xizmatlari)', color: 'bg-blue-500/10', borderColor: 'border-blue-500/30' },
  { id: 'admin', name: 'Admin panel (Boshqaruv paneli)', color: 'bg-purple-500/10', borderColor: 'border-purple-500/30' },
  { id: 'everywhere', name: 'Hamma joyda (Barcha qatlamlar)', color: 'bg-emerald-500/10', borderColor: 'border-emerald-500/30' },
]

const components: SecurityComponent[] = [
  { id: 'mfa', name: 'MFA', description: 'Ikki omilli autentifikatsiya — barcha foydalanuvchilar uchun', correctZone: 'login' },
  { id: 'rate-limit', name: 'Rate Limiting', description: 'Brute-force oldini olish uchun so\'rovlar tezligini cheklash', correctZone: 'api' },
  { id: 'rbac', name: 'RBAC', description: 'Rolga asoslangan kirish nazorati (Role-based access control)', correctZone: 'admin' },
  { id: 'audit', name: 'Audit Logs', description: 'Barcha muhim amallarni qayd etish', correctZone: 'everywhere' },
  { id: 'waf', name: 'WAF', description: 'Web Application Firewall — internetdan kirish nuqtasida', correctZone: 'edge' },
  { id: 'least-privilege', name: 'Least Privilege', description: 'Faqat kerakli ruxsatlar tamoyili', correctZone: 'everywhere' },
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
    <LabPanel
      title="Arxitektura muammosi"
      icon={Network}
      description="E-commerce platforma: foydalanuvchilar login qiladi, buyurtma beradi, adminlar mahsulotlarni boshqaradi. Himoya choralari qayerga qo'yiladi?"
    >
      {allPlaced && (
        <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-4 flex items-center gap-3 mb-6">
          <CheckCircle2 size={20} className="text-emerald-400" />
          <div>
            <p className="font-semibold text-emerald-400">Barcha komponentlar to'g'ri joylashtirildi!</p>
            <p className="text-sm text-emerald-400/80">Siz xavfsiz arxitekturani to'g'ri tuzganingiz.</p>
          </div>
        </div>
      )}

      {/* Architecture zones */}
      <div className="space-y-3 mb-6">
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
              <h3 className="text-sm font-semibold text-slate-300 mb-2">{zone.name}</h3>
              <div className="flex flex-wrap gap-2">
                {zonePlacements.map(p => {
                  const comp = components.find(c => c.id === p.componentId)
                  return comp ? (
                    <span key={comp.id} className="bg-slate-800 border border-emerald-500/30 text-sm text-slate-300 px-3 py-1 rounded-full shadow-sm flex items-center gap-1">
                      <CheckCircle2 size={12} className="text-emerald-400" />
                      {comp.name}
                    </span>
                  ) : null
                })}
                {zonePlacements.length === 0 && (
                  <span className="text-xs text-slate-500 italic">Komponentlarni bu yerga tashlang</span>
                )}
              </div>
            </div>
          )
        })}
      </div>

      {/* Available components */}
      <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-5">
        <h3 className="text-sm font-semibold text-slate-300 mb-3">Xavfsizlik komponentlari (sudrab tashlang):</h3>
        <div className="grid gap-2 sm:grid-cols-2">
          {unplaced.map(comp => (
            <div
              key={comp.id}
              draggable
              onDragStart={() => setDragging(comp.id)}
              className={`p-3 rounded-lg border-2 cursor-grab active:cursor-grabbing transition-all ${
                feedback[comp.id] === 'wrong'
                  ? 'border-red-500/50 bg-red-500/10 animate-pulse'
                  : 'border-slate-700 bg-slate-800/50 hover:border-purple-500/40'
              }`}
            >
              <p className="text-sm font-semibold text-slate-300">{comp.name}</p>
              <p className="text-xs text-slate-500">{comp.description}</p>
              {feedback[comp.id] === 'wrong' && (
                <p className="text-xs text-red-400 mt-1 flex items-center gap-1">
                  <XCircle size={12} /> Noto'g'ri zona! Qayta urinib ko'ring.
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </LabPanel>
  )
}
