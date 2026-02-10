import { useState, useRef, useCallback } from 'react'
import { KeyRound, Shield, ShieldAlert, ShieldCheck, Clock, Lock, Smartphone } from 'lucide-react'
import LabPanel from '../ui/LabPanel'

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
    <LabPanel
      title="Login hujumi simulyatsiyasi"
      icon={KeyRound}
      description="Credential stuffing hujumini kuzating va himoya mexanizmlarini yoqing/o'chiring"
    >
      {/* Fake login form */}
      <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-5 mb-6">
        <div className="max-w-sm mx-auto space-y-3">
          <div className="text-center mb-4">
            <div className="w-12 h-12 bg-slate-700/50 rounded-full flex items-center justify-center mx-auto mb-2">
              <Lock size={20} className="text-slate-400" />
            </div>
            <p className="text-sm font-semibold text-slate-300">Kirish sahifasi (simulyatsiya)</p>
          </div>
          <input
            readOnly
            value="admin@company.uz"
            className="w-full px-3 py-2 text-sm border border-slate-700 rounded-lg bg-slate-800 text-slate-300"
          />
          <input
            readOnly
            value="********"
            className="w-full px-3 py-2 text-sm border border-slate-700 rounded-lg bg-slate-800 text-slate-300"
          />
          <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-100 ${
                isLockedOut || mfaBlocked ? 'bg-emerald-500' : attempts > 50 ? 'bg-red-500' : 'bg-amber-500'
              }`}
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <p className="text-center text-sm font-mono text-slate-400">
            Urinishlar: {attempts} / 100
          </p>
        </div>
      </div>

      {/* Controls */}
      <div className="flex gap-3 flex-wrap mb-6">
        <button
          onClick={startAttack}
          disabled={isRunning || isLockedOut || mfaBlocked}
          className="px-4 py-2 bg-red-600 text-white text-sm font-medium rounded-lg hover:bg-red-700 disabled:opacity-50 transition-colors"
        >
          {isRunning ? 'Hujum davom etmoqda...' : 'Hujumni boshlash'}
        </button>
        <button
          onClick={reset}
          className="px-4 py-2 bg-slate-700 text-slate-300 text-sm font-medium rounded-lg hover:bg-slate-600 transition-colors"
        >
          Qaytarish
        </button>
      </div>

      {/* Status messages */}
      {isLockedOut && (
        <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-4 flex items-start gap-3 mb-6">
          <ShieldCheck size={20} className="text-emerald-400 shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold text-emerald-400">Akkount bloklandi!</p>
            <p className="text-sm text-emerald-400/80">5 ta noto'g'ri urinishdan keyin akkount vaqtincha bloklandi. Tajovuzkor kira olmaydi.</p>
          </div>
        </div>
      )}

      {mfaBlocked && (
        <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-4 flex items-start gap-3 mb-6">
          <ShieldCheck size={20} className="text-emerald-400 shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold text-emerald-400">MFA himoya qildi!</p>
            <p className="text-sm text-emerald-400/80">Parolni topgan bo'lsa ham, ikkinchi omil (telefon kodi) kerak. Tajovuzkor o'ta olmaydi.</p>
          </div>
        </div>
      )}

      {attempts >= 100 && !isLockedOut && !mfaBlocked && (
        <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-4 flex items-start gap-3 mb-6">
          <ShieldAlert size={20} className="text-red-400 shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold text-red-400">Akkount buzildi!</p>
            <p className="text-sm text-red-400/80">Himoya choralarisiz tajovuzkor 100 ta parolni tezda sinab, to'g'risini topdi.</p>
          </div>
        </div>
      )}

      {/* Defense toggles */}
      <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-5">
        <h3 className="text-sm font-semibold text-slate-300 mb-4 flex items-center gap-2">
          <Shield size={16} className="text-slate-400" />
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
                  className="w-4 h-4 rounded border-slate-600 accent-blue-500"
                />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <Icon size={16} className="text-slate-400" />
                  <span className="text-sm font-medium text-slate-300">{title}</span>
                </div>
                <p className="text-xs text-slate-500 mt-0.5">{desc}</p>
              </div>
            </label>
          ))}
        </div>
      </div>
    </LabPanel>
  )
}
