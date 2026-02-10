import { useState } from 'react'
import { Terminal, Shield, CheckCircle2, AlertTriangle } from 'lucide-react'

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
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
          <Terminal size={24} className="text-green-600" />
          Mini laboratoriya
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Har bir endpoint uchun 5 ta xavfsizlik nazoratini tanlang
        </p>
      </div>

      {/* Endpoint selector */}
      <div className="flex gap-2">
        {endpoints.map(ep => (
          <button
            key={ep.id}
            onClick={() => switchEndpoint(ep.id)}
            className={`px-4 py-2 text-sm font-mono rounded-lg transition-colors ${
              activeEndpoint === ep.id
                ? 'bg-primary text-white'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            {ep.method} {ep.path}
          </button>
        ))}
      </div>

      {/* Endpoint info */}
      <div className="bg-slate-900 text-green-400 rounded-xl p-5 font-mono text-sm">
        <p className="text-slate-500"># Endpoint ma'lumoti</p>
        <p>$ curl -X {endpoint.method} https://api.example.uz{endpoint.path}</p>
        <p className="text-slate-400 mt-1"># {endpoint.description}</p>
        <p className="text-yellow-400 mt-2"># 5 ta xavfsizlik nazoratini tanlang:</p>
      </div>

      {/* Controls selection */}
      <div className="bg-white border border-slate-200 rounded-xl p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold text-slate-700 flex items-center gap-2">
            <Shield size={16} />
            Xavfsizlik nazorati ({selectedControls.length}/5 tanlandi)
          </h3>
          {submitted && (
            <button onClick={handleReset} className="text-xs text-primary-light hover:underline">
              Qayta urinish
            </button>
          )}
        </div>

        <div className="grid gap-2 sm:grid-cols-2">
          {availableControls.map(control => {
            const isSelected = selectedControls.includes(control.id)
            const isRequired = endpoint.requiredControls.includes(control.id)
            let borderClass = 'border-slate-200'
            if (submitted) {
              if (isSelected && isRequired) borderClass = 'border-green-400 bg-green-50'
              else if (isSelected && !isRequired) borderClass = 'border-red-400 bg-red-50'
              else if (!isSelected && isRequired) borderClass = 'border-amber-400 bg-amber-50'
            } else if (isSelected) {
              borderClass = 'border-primary-light bg-blue-50'
            }

            return (
              <button
                key={control.id}
                onClick={() => toggleControl(control.id)}
                disabled={submitted}
                className={`p-3 rounded-lg border-2 text-left transition-colors ${borderClass}`}
              >
                <div className="flex items-center gap-2">
                  {submitted && isSelected && isRequired && <CheckCircle2 size={14} className="text-green-600" />}
                  {submitted && isSelected && !isRequired && <AlertTriangle size={14} className="text-red-500" />}
                  {submitted && !isSelected && isRequired && <AlertTriangle size={14} className="text-amber-500" />}
                  <span className="text-sm font-semibold text-slate-800">{control.name}</span>
                </div>
                <p className="text-xs text-slate-500 mt-0.5">{control.description}</p>
                {submitted && !isSelected && isRequired && (
                  <p className="text-xs text-amber-600 mt-1">Bu kerak edi!</p>
                )}
                {submitted && isSelected && !isRequired && (
                  <p className="text-xs text-red-600 mt-1">Bu endpoint uchun shart emas</p>
                )}
              </button>
            )
          })}
        </div>

        {!submitted && selectedControls.length === 5 && (
          <button
            onClick={handleSubmit}
            className="mt-4 w-full py-2 bg-primary text-white text-sm font-medium rounded-lg hover:bg-primary-dark transition-colors"
          >
            Tekshirish
          </button>
        )}
      </div>

      {/* Results */}
      {submitted && (
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <h3 className="text-sm font-semibold text-slate-700 mb-3">Natija:</h3>
          {(() => {
            const { correct, wrong, total } = getScore()
            const score = Math.round((correct / total) * 100)
            return (
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <div className="w-full h-3 bg-slate-200 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${score >= 80 ? 'bg-green-500' : score >= 50 ? 'bg-amber-500' : 'bg-red-500'}`}
                      style={{ width: `${score}%` }}
                    />
                  </div>
                  <span className="text-sm font-semibold">{score}%</span>
                </div>
                <p className="text-sm text-slate-600">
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
    </div>
  )
}
