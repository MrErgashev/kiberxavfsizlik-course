import { useState } from 'react'
import { Terminal, Shield, CheckCircle2, AlertTriangle } from 'lucide-react'
import LabPanel from '../ui/LabPanel'

interface Control {
  id: string
  name: string
  description: string
}

const availableControls: Control[] = [
  { id: 'input-validation', name: 'Input Validation', description: 'Kiritilgan ma\'lumotlarni tekshirish' },
  { id: 'auth-required', name: 'Authentication', description: 'Foydalanuvchini tasdiqlash' },
  { id: 'rate-limiting', name: 'Rate Limiting', description: 'So\'rovlar tezligini cheklash' },
  { id: 'logging', name: 'Logging', description: 'Barcha so\'rovlarni qayd etish' },
  { id: 'encryption', name: 'Encryption', description: 'Ma\'lumotlarni shifrlash' },
  { id: 'rbac', name: 'RBAC', description: 'Rolga asoslangan ruxsat' },
  { id: 'mfa', name: 'MFA', description: 'Ikki omilli tasdiqlash' },
  { id: 'csrf-protection', name: 'CSRF Protection', description: 'Cross-site request firibgarlikdan himoya' },
]

interface Endpoint {
  id: string
  path: string
  method: string
  requiredControls: string[]
  description: string
}

const endpoints: Endpoint[] = [
  {
    id: 'login',
    path: '/login',
    method: 'POST',
    requiredControls: ['input-validation', 'rate-limiting', 'logging', 'encryption', 'csrf-protection'],
    description: 'Foydalanuvchi login endpointi',
  },
  {
    id: 'export',
    path: '/users/export',
    method: 'GET',
    requiredControls: ['auth-required', 'rbac', 'logging', 'rate-limiting', 'encryption'],
    description: 'Barcha foydalanuvchilar ma\'lumotini eksport qilish',
  },
]

export default function MiniLab() {
  const [activeEndpoint, setActiveEndpoint] = useState<string>('login')
  const [selectedControls, setSelectedControls] = useState<string[]>([])
  const [submitted, setSubmitted] = useState(false)

  const endpoint = endpoints.find(e => e.id === activeEndpoint)!

  const toggleControl = (id: string) => {
    if (submitted) return
    setSelectedControls(prev =>
      prev.includes(id) ? prev.filter(c => c !== id) : prev.length < 5 ? [...prev, id] : prev
    )
  }

  const handleSubmit = () => {
    setSubmitted(true)
  }

  const handleReset = () => {
    setSelectedControls([])
    setSubmitted(false)
  }

  const switchEndpoint = (id: string) => {
    setActiveEndpoint(id)
    setSelectedControls([])
    setSubmitted(false)
  }

  const getScore = () => {
    const correct = selectedControls.filter(c => endpoint.requiredControls.includes(c)).length
    const wrong = selectedControls.filter(c => !endpoint.requiredControls.includes(c)).length
    return { correct, wrong, total: endpoint.requiredControls.length }
  }

  return (
    <LabPanel
      title="Mini laboratoriya"
      icon={Terminal}
      description="Har bir endpoint uchun 5 ta xavfsizlik nazoratini tanlang"
    >
      {/* Endpoint selector */}
      <div className="flex gap-2 mb-6">
        {endpoints.map(ep => (
          <button
            key={ep.id}
            onClick={() => switchEndpoint(ep.id)}
            className={`px-4 py-2 text-sm font-mono rounded-lg transition-all ${
              activeEndpoint === ep.id
                ? 'bg-blue-500 text-white shadow-[0_0_12px_rgba(59,130,246,0.3)]'
                : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
            }`}
          >
            {ep.method} {ep.path}
          </button>
        ))}
      </div>

      {/* Endpoint info */}
      <div className="bg-[#161b22] rounded-xl p-5 font-mono text-sm mb-6">
        <p className="text-slate-500"># Endpoint ma'lumoti</p>
        <p className="text-emerald-400">$ curl -X {endpoint.method} https://api.example.uz{endpoint.path}</p>
        <p className="text-slate-500 mt-1"># {endpoint.description}</p>
        <p className="text-yellow-400 mt-2"># 5 ta xavfsizlik nazoratini tanlang:</p>
      </div>

      {/* Controls selection */}
      <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-5 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold text-slate-300 flex items-center gap-2">
            <Shield size={16} className="text-slate-400" />
            Xavfsizlik nazorati ({selectedControls.length}/5 tanlandi)
          </h3>
          {submitted && (
            <button onClick={handleReset} className="text-xs text-blue-400 hover:text-blue-300 transition-colors">
              Qayta urinish
            </button>
          )}
        </div>

        <div className="grid gap-2 sm:grid-cols-2">
          {availableControls.map(control => {
            const isSelected = selectedControls.includes(control.id)
            const isRequired = endpoint.requiredControls.includes(control.id)
            let borderClass = 'border-slate-700'
            if (submitted) {
              if (isSelected && isRequired) borderClass = 'border-emerald-500/40 bg-emerald-500/10'
              else if (isSelected && !isRequired) borderClass = 'border-red-500/40 bg-red-500/10'
              else if (!isSelected && isRequired) borderClass = 'border-amber-500/40 bg-amber-500/10'
            } else if (isSelected) {
              borderClass = 'border-blue-500/40 bg-blue-500/10'
            }

            return (
              <button
                key={control.id}
                onClick={() => toggleControl(control.id)}
                disabled={submitted}
                className={`p-3 rounded-lg border-2 text-left transition-colors ${borderClass}`}
              >
                <div className="flex items-center gap-2">
                  {submitted && isSelected && isRequired && <CheckCircle2 size={14} className="text-emerald-400" />}
                  {submitted && isSelected && !isRequired && <AlertTriangle size={14} className="text-red-400" />}
                  {submitted && !isSelected && isRequired && <AlertTriangle size={14} className="text-amber-400" />}
                  <span className="text-sm font-semibold text-slate-300">{control.name}</span>
                </div>
                <p className="text-xs text-slate-500 mt-0.5">{control.description}</p>
                {submitted && !isSelected && isRequired && (
                  <p className="text-xs text-amber-400 mt-1">Bu kerak edi!</p>
                )}
                {submitted && isSelected && !isRequired && (
                  <p className="text-xs text-red-400 mt-1">Bu endpoint uchun shart emas</p>
                )}
              </button>
            )
          })}
        </div>

        {!submitted && selectedControls.length === 5 && (
          <button
            onClick={handleSubmit}
            className="mt-4 w-full py-2 bg-blue-500 text-white text-sm font-medium rounded-lg hover:bg-blue-600 shadow-[0_0_16px_rgba(59,130,246,0.3)] transition-all"
          >
            Tekshirish
          </button>
        )}
      </div>

      {/* Results */}
      {submitted && (
        <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-5">
          <h3 className="text-sm font-semibold text-slate-300 mb-3">Natija:</h3>
          {(() => {
            const { correct, wrong, total } = getScore()
            const score = Math.round((correct / total) * 100)
            return (
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <div className="w-full h-3 bg-slate-700 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all ${score >= 80 ? 'bg-emerald-500' : score >= 50 ? 'bg-amber-500' : 'bg-red-500'}`}
                      style={{ width: `${score}%` }}
                    />
                  </div>
                  <span className="text-sm font-semibold text-slate-300">{score}%</span>
                </div>
                <p className="text-sm text-slate-400">
                  {correct}/{total} to'g'ri nazorat tanlandi, {wrong} ta keraksiz tanlandi.
                </p>
                <p className="text-sm text-slate-500 mt-2">
                  {score >= 80
                    ? 'Ajoyib! Siz xavfsizlik nazoratlarini yaxshi tushunasiz.'
                    : score >= 50
                    ? 'Yaxshi boshlang\'ich! Lekin ba\'zi muhim nazoratlarni qo\'shishingiz kerak.'
                    : 'Ko\'proq mashq qilishingiz kerak. Har bir endpoint uchun qanday himoya kerakligini o\'rganing.'
                  }
                </p>
              </div>
            )
          })()}
        </div>
      )}
    </LabPanel>
  )
}
