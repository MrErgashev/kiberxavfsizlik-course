import { useState, useRef, useCallback } from 'react'
import { KeyRound, Shield, ShieldAlert, ShieldCheck, Clock, Lock, Smartphone } from 'lucide-react'

export default function LoginAbuse() {
  const [attempts, setAttempts] = useState(0)
  const [isRunning, setIsRunning] = useState(false)
  const [defenses, setDefenses] = useState({
    rateLimiting: false,
    lockout: false,
    mfa: false,
  })
  const [isLockedOut, setIsLockedOut] = useState(false)
  const [mfaBlocked, setMfaBlocked] = useState(false)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const attemptsRef = useRef(0)

  const stopAttack = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }
    setIsRunning(false)
  }, [])

  const startAttack = () => {
    setAttempts(0)
    attemptsRef.current = 0
    setIsLockedOut(false)
    setMfaBlocked(false)
    setIsRunning(true)

    const interval = defenses.rateLimiting ? 1000 : 100
    intervalRef.current = setInterval(() => {
      attemptsRef.current += 1
      setAttempts(attemptsRef.current)

      if (defenses.lockout && attemptsRef.current >= 5) {
        setIsLockedOut(true)
        stopAttack()
        return
      }

      if (defenses.mfa && attemptsRef.current >= 3) {
        setMfaBlocked(true)
        stopAttack()
        return
      }

      if (attemptsRef.current >= 100) {
        stopAttack()
      }
    }, interval)
  }

  const reset = () => {
    stopAttack()
    setAttempts(0)
    attemptsRef.current = 0
    setIsLockedOut(false)
    setMfaBlocked(false)
  }

  const toggleDefense = (key: keyof typeof defenses) => {
    reset()
    setDefenses(prev => ({ ...prev, [key]: !prev[key] }))
  }

  const progressPercent = Math.min((attempts / 100) * 100, 100)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
          <KeyRound size={24} className="text-red-600" />
          Login hujumi simulyatsiyasi
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Credential stuffing hujumini kuzating va himoya mexanizmlarini yoqing/o'chiring
        </p>
      </div>

      {/* Fake login form */}
      <div className="bg-white border border-slate-200 rounded-xl p-5">
        <div className="max-w-sm mx-auto space-y-3">
          <div className="text-center mb-4">
            <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-2">
              <Lock size={20} className="text-slate-500" />
            </div>
            <p className="text-sm font-semibold text-slate-700">Kirish sahifasi (simulyatsiya)</p>
          </div>
          <input
            readOnly
            value="admin@company.uz"
            className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-slate-50"
          />
          <input
            readOnly
            value="********"
            className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-slate-50"
          />
          <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-100 ${
                isLockedOut || mfaBlocked ? 'bg-green-500' : attempts > 50 ? 'bg-red-500' : 'bg-amber-500'
              }`}
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <p className="text-center text-sm font-mono text-slate-600">
            Urinishlar: {attempts} / 100
          </p>
        </div>
      </div>

      {/* Controls */}
      <div className="flex gap-3 flex-wrap">
        <button
          onClick={startAttack}
          disabled={isRunning || isLockedOut || mfaBlocked}
          className="px-4 py-2 bg-red-600 text-white text-sm font-medium rounded-lg hover:bg-red-700 disabled:opacity-50 transition-colors"
        >
          {isRunning ? 'Hujum davom etmoqda...' : 'Hujumni boshlash'}
        </button>
        <button
          onClick={reset}
          className="px-4 py-2 bg-slate-200 text-slate-700 text-sm font-medium rounded-lg hover:bg-slate-300 transition-colors"
        >
          Qaytarish
        </button>
      </div>

      {/* Status messages */}
      {isLockedOut && (
        <div className="bg-green-50 border border-green-200 rounded-xl p-4 flex items-start gap-3">
          <ShieldCheck size={20} className="text-green-500 shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold text-green-700">Akkount bloklandi!</p>
            <p className="text-sm text-green-600">5 ta noto'g'ri urinishdan keyin akkount vaqtincha bloklandi. Tajovuzkor kira olmaydi.</p>
          </div>
        </div>
      )}

      {mfaBlocked && (
        <div className="bg-green-50 border border-green-200 rounded-xl p-4 flex items-start gap-3">
          <ShieldCheck size={20} className="text-green-500 shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold text-green-700">MFA himoya qildi!</p>
            <p className="text-sm text-green-600">Parolni topgan bo'lsa ham, ikkinchi omil (telefon kodi) kerak. Tajovuzkor o'ta olmaydi.</p>
          </div>
        </div>
      )}

      {attempts >= 100 && !isLockedOut && !mfaBlocked && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-start gap-3">
          <ShieldAlert size={20} className="text-red-500 shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold text-red-700">Akkount buzildi!</p>
            <p className="text-sm text-red-600">Himoya choralarisiz tajovuzkor 100 ta parolni tezda sinab, to'g'risini topdi.</p>
          </div>
        </div>
      )}

      {/* Defense toggles */}
      <div className="bg-white border border-slate-200 rounded-xl p-5">
        <h3 className="text-sm font-semibold text-slate-700 mb-4 flex items-center gap-2">
          <Shield size={16} />
          Himoya mexanizmlari
        </h3>
        <div className="space-y-4">
          {[
            {
              key: 'rateLimiting' as const,
              icon: Clock,
              title: 'Rate Limiting (Tezlik cheklash)',
              desc: 'Har bir IP dan so\'rovlar sonini cheklaydi. Hujum 10x sekinlashadi.',
            },
            {
              key: 'lockout' as const,
              icon: Lock,
              title: 'Account Lockout (Akkount bloklash)',
              desc: '5 ta noto\'g\'ri urinishdan keyin akkount vaqtincha bloklanadi.',
            },
            {
              key: 'mfa' as const,
              icon: Smartphone,
              title: 'MFA (Ikki omilli tasdiqlash)',
              desc: 'Paroldan tashqari telefonga kod yuboriladi. Eng kuchli himoya.',
            },
          ].map(({ key, icon: Icon, title, desc }) => (
            <label key={key} className="flex items-start gap-3 cursor-pointer">
              <div className="mt-0.5">
                <input
                  type="checkbox"
                  checked={defenses[key]}
                  onChange={() => toggleDefense(key)}
                  className="w-4 h-4 rounded border-slate-300 text-primary accent-primary"
                />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <Icon size={16} className="text-slate-500" />
                  <span className="text-sm font-medium text-slate-700">{title}</span>
                </div>
                <p className="text-xs text-slate-500 mt-0.5">{desc}</p>
              </div>
            </label>
          ))}
        </div>
      </div>
    </div>
  )
}
