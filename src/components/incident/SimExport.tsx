import { useState, useMemo } from 'react'
import { Download, Shield, ToggleLeft, ToggleRight, BarChart3, Info, AlertTriangle } from 'lucide-react'
import GlassCard from '../ui/GlassCard'
import PageHeader from '../ui/PageHeader'

interface Defense {
  id: string
  name: string
  description: string
  recordsBlocked: number
  detectionTimeReduction: number // hours reduced
  riskReduction: number // 0-100
}

const allDefenses: Defense[] = [
  {
    id: 'mfa',
    name: "MFA (Ko'p bosqichli tasdiqlash)",
    description: "Login qilganda ikkinchi tasdiqlash kerak — parolni bilsa ham kira olmaydi.",
    recordsBlocked: 15000000,
    detectionTimeReduction: 48,
    riskReduction: 40,
  },
  {
    id: 'rate-limit',
    name: 'Tezlik cheklovi (Rate Limiting)',
    description: "Qisqa vaqtda ko'p urinishni avtomatik to'xtatish — credential stuffing ishlamaydi.",
    recordsBlocked: 12000000,
    detectionTimeReduction: 46,
    riskReduction: 25,
  },
  {
    id: 'rbac',
    name: "RBAC (Rol bo'yicha ruxsat)",
    description: "Admin faqat o'z bo'limini ko'radi, butun bazaga kirish mumkin emas.",
    recordsBlocked: 14500000,
    detectionTimeReduction: 0,
    riskReduction: 20,
  },
  {
    id: 'approval',
    name: "Eksportni tasdiqlash (2-bosqichli ruxsat)",
    description: "Katta hajmli eksport uchun ikkinchi admin tasdiqlashi kerak.",
    recordsBlocked: 15000000,
    detectionTimeReduction: 47,
    riskReduction: 30,
  },
  {
    id: 'audit-alert',
    name: "Audit loglari + Ogohlantirish (Alert)",
    description: "Barcha muhim harakatlar qayd qilinadi va anomaliya darhol xabar beriladi.",
    recordsBlocked: 10000000,
    detectionTimeReduction: 47,
    riskReduction: 15,
  },
]

const BASE_RECORDS = 15000000
const BASE_DETECTION_TIME = 48
const BASE_RISK = 100

export default function SimExport() {
  const [activeDefenses, setActiveDefenses] = useState<Set<string>>(new Set())
  const [exportAttempted, setExportAttempted] = useState(false)

  const toggleDefense = (id: string) => {
    setActiveDefenses(prev => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
    setExportAttempted(false)
  }

  const metrics = useMemo(() => {
    if (activeDefenses.size === 0) {
      return {
        leakedRecords: BASE_RECORDS,
        detectionTime: BASE_DETECTION_TIME,
        riskLevel: BASE_RISK,
      }
    }

    const active = allDefenses.filter(d => activeDefenses.has(d.id))

    // MFA or approval blocks everything
    const hasMfa = activeDefenses.has('mfa')
    const hasApproval = activeDefenses.has('approval')

    let leaked = BASE_RECORDS
    if (hasMfa) leaked = 0
    else if (hasApproval) leaked = 0
    else {
      const blockRate = active.reduce((sum, d) => sum + d.recordsBlocked, 0) / active.length / BASE_RECORDS
      leaked = Math.max(0, Math.round(BASE_RECORDS * (1 - Math.min(blockRate, 0.99))))
    }

    let detectionTime = BASE_DETECTION_TIME
    const timeReduction = active.reduce((sum, d) => sum + d.detectionTimeReduction, 0)
    detectionTime = Math.max(0.1, BASE_DETECTION_TIME - timeReduction)
    if (detectionTime < 1) detectionTime = parseFloat(detectionTime.toFixed(1))

    let risk = BASE_RISK
    active.forEach(d => { risk -= d.riskReduction })
    risk = Math.max(0, risk)

    return { leakedRecords: leaked, detectionTime, riskLevel: risk }
  }, [activeDefenses])

  const riskColor = metrics.riskLevel > 70 ? 'text-danger' :
    metrics.riskLevel > 40 ? 'text-warning' : 'text-success'

  const riskLabel = metrics.riskLevel > 70 ? 'Yuqori' :
    metrics.riskLevel > 40 ? "O'rta" : 'Past'

  const formatNumber = (n: number) => n.toLocaleString('uz-UZ')

  const explanations = useMemo(() => {
    const items: string[] = []
    if (activeDefenses.has('mfa')) {
      items.push("MFA yoqilgan — hujumchi parolni bilsa ham, ikkinchi tasdiqlashsiz kira olmaydi. Bu hujumning dastlabki bosqichida to'xtaydi.")
    }
    if (activeDefenses.has('rate-limit')) {
      items.push("Tezlik cheklovi — 400+ login urinish avtomatik bloklanadi. Credential stuffing muvaffaqiyatsiz bo'ladi.")
    }
    if (activeDefenses.has('rbac')) {
      items.push("RBAC — hatto kirsa ham, admin faqat o'z bo'limidagi ma'lumotlarni ko'radi. 15 million yozuvga kirish imkonsiz.")
    }
    if (activeDefenses.has('approval')) {
      items.push("2-bosqichli ruxsat — katta eksport uchun ikkinchi admin tasdiqlashi kerak. Yolg'iz hujumchi eksport qila olmaydi.")
    }
    if (activeDefenses.has('audit-alert')) {
      items.push("Audit + Alert — anomal faoliyat darhol SOC jamoasiga xabar beriladi. Aniqlash vaqti daqiqalarga tushadi.")
    }
    return items
  }, [activeDefenses])

  return (
    <div className="space-y-6">
      <PageHeader
        icon={Download}
        iconColor="red"
        title="Simulyatsiya 2: Eksport va himoya choralari"
        subtitle="Himoya choralarini yoqing/o'chiring va natijani kuzating"
      />

      <GlassCard variant="info">
        <div className="flex items-start gap-3">
          <Info size={20} className="text-info shrink-0 mt-0.5" />
          <p className="text-sm text-text-secondary">
            <strong className="text-text-primary">Topshiriq:</strong> Pastdagi soxta admin panelda himoya
            choralarini yoqing/o'chiring va «Eksport qilish» tugmasini bosing. Metrikalar kartasida
            qaysi himoya qanday ta'sir qilishini kuzating. Barcha ma'lumotlar sun'iy (synthetic).
          </p>
        </div>
      </GlassCard>

      {/* Fake admin panel */}
      <div className="bg-[#0d1117] border border-[rgba(148,163,184,0.1)] rounded-2xl overflow-hidden">
        {/* Terminal bar */}
        <div className="flex items-center gap-2 px-4 py-3 border-b border-[rgba(148,163,184,0.1)]">
          <div className="w-3 h-3 rounded-full bg-red-500/80" />
          <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
          <div className="w-3 h-3 rounded-full bg-green-500/80" />
          <span className="ml-2 text-xs font-mono text-slate-500">admin-panel.company.uz — Foydalanuvchilar bo'limi</span>
        </div>

        <div className="p-5 space-y-5">
          {/* Defense toggles */}
          <div>
            <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-wider mb-3">Himoya choralari</h3>
            <div className="space-y-2">
              {allDefenses.map(d => {
                const active = activeDefenses.has(d.id)
                return (
                  <button
                    key={d.id}
                    onClick={() => toggleDefense(d.id)}
                    className={`w-full flex items-center gap-3 p-3 rounded-xl border transition-all text-left ${
                      active
                        ? 'border-emerald-500/50 bg-emerald-500/10'
                        : 'border-slate-700 bg-slate-800/50 hover:border-slate-600'
                    }`}
                  >
                    {active
                      ? <ToggleRight size={24} className="text-emerald-400 shrink-0" />
                      : <ToggleLeft size={24} className="text-slate-600 shrink-0" />
                    }
                    <div className="flex-1 min-w-0">
                      <p className={`text-sm font-medium ${active ? 'text-emerald-300' : 'text-slate-300'}`}>{d.name}</p>
                      <p className="text-xs text-slate-500 mt-0.5">{d.description}</p>
                    </div>
                    <span className={`text-xs font-mono px-2 py-0.5 rounded-full ${
                      active ? 'bg-emerald-500/20 text-emerald-400' : 'bg-slate-700 text-slate-500'
                    }`}>
                      {active ? 'ON' : 'OFF'}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Export button */}
          <div className="flex justify-center">
            <button
              onClick={() => setExportAttempted(true)}
              className="px-6 py-3 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-xl transition-all flex items-center gap-2 hover:shadow-[0_0_20px_rgba(239,68,68,0.3)]"
            >
              <Download size={18} />
              Foydalanuvchilarni eksport qilish
            </button>
          </div>

          {/* Export result */}
          {exportAttempted && (
            <div className={`p-4 rounded-xl border ${
              metrics.leakedRecords === 0
                ? 'border-emerald-500/30 bg-emerald-500/10'
                : 'border-red-500/30 bg-red-500/10'
            }`}>
              {metrics.leakedRecords === 0 ? (
                <div className="flex items-center gap-2">
                  <Shield size={20} className="text-emerald-400" />
                  <p className="text-emerald-300 font-medium">
                    Eksport bloklandi! Himoya choralari muvaffaqiyatli ishladi.
                  </p>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <AlertTriangle size={20} className="text-red-400" />
                  <p className="text-red-300 font-medium">
                    Eksport muvaffaqiyatli — {formatNumber(metrics.leakedRecords)} yozuv chiqib ketdi!
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Metrics cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <GlassCard>
          <div className="text-center">
            <BarChart3 size={20} className="text-accent mx-auto mb-2" />
            <p className="text-xs text-text-muted uppercase tracking-wider">Chiqib ketgan yozuvlar</p>
            <p className={`text-2xl font-bold mt-1 ${metrics.leakedRecords === 0 ? 'text-success' : 'text-danger'}`}>
              {formatNumber(metrics.leakedRecords)}
            </p>
            <p className="text-xs text-text-muted mt-1">/ {formatNumber(BASE_RECORDS)}</p>
          </div>
        </GlassCard>

        <GlassCard>
          <div className="text-center">
            <BarChart3 size={20} className="text-accent mx-auto mb-2" />
            <p className="text-xs text-text-muted uppercase tracking-wider">Aniqlash vaqti</p>
            <p className={`text-2xl font-bold mt-1 ${metrics.detectionTime <= 1 ? 'text-success' : metrics.detectionTime <= 24 ? 'text-warning' : 'text-danger'}`}>
              {metrics.detectionTime < 1 ? `${(metrics.detectionTime * 60).toFixed(0)} daqiqa` : `${metrics.detectionTime} soat`}
            </p>
            <p className="text-xs text-text-muted mt-1">/ {BASE_DETECTION_TIME} soat (asl holat)</p>
          </div>
        </GlassCard>

        <GlassCard>
          <div className="text-center">
            <BarChart3 size={20} className="text-accent mx-auto mb-2" />
            <p className="text-xs text-text-muted uppercase tracking-wider">Xavf darajasi</p>
            <p className={`text-2xl font-bold mt-1 ${riskColor}`}>
              {metrics.riskLevel}%
            </p>
            <p className={`text-xs mt-1 font-medium ${riskColor}`}>{riskLabel}</p>
          </div>
        </GlassCard>
      </div>

      {/* Explanation panel */}
      {explanations.length > 0 && (
        <GlassCard variant="success">
          <h3 className="text-sm font-semibold text-text-secondary uppercase tracking-wider mb-3">Himoya choralari ta'siri</h3>
          <div className="space-y-2">
            {explanations.map((exp, i) => (
              <div key={i} className="flex items-start gap-2">
                <Shield size={14} className="text-success shrink-0 mt-0.5" />
                <p className="text-sm text-text-secondary">{exp}</p>
              </div>
            ))}
          </div>
        </GlassCard>
      )}

      {activeDefenses.size === 0 && (
        <GlassCard variant="danger">
          <div className="flex items-start gap-3">
            <AlertTriangle size={20} className="text-danger shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-text-primary">Hech qanday himoya yoqilmagan!</p>
              <p className="text-sm text-text-secondary mt-1">
                Hech qanday himoya chorasiz tizim to'liq himoyasiz. Hujumchi to'siqsiz 15 million
                yozuvni eksport qila oladi va hodisa faqat 48 soatdan keyin aniqlanadi.
              </p>
            </div>
          </div>
        </GlassCard>
      )}
    </div>
  )
}
