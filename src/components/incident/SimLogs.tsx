import { useState, useMemo } from 'react'
import { ScrollText, AlertTriangle, CheckCircle2, XCircle, Shield, Info } from 'lucide-react'
import GlassCard from '../ui/GlassCard'
import PageHeader from '../ui/PageHeader'
import GlowButton from '../ui/GlowButton'

interface LogEntry {
  time: string
  hour: number
  source: string
  event: string
  severity: 'normal' | 'suspicious' | 'critical'
  shouldAlert: boolean
  alertReason?: string
}

const syntheticLogs: LogEntry[] = [
  { time: '02:10', hour: 0, source: 'Auth', event: "Noma'lum IP dan 47 ta login urinish (credential stuffing)", severity: 'suspicious', shouldAlert: true, alertReason: "Qisqa vaqtda ko'p login urinish — tezlik cheklovi (rate limiting) va ogohlantirish kerak edi." },
  { time: '02:12', hour: 0.03, source: 'Auth', event: "Login urinishlar davom etmoqda — 120 ta noto'g'ri parol", severity: 'suspicious', shouldAlert: true, alertReason: "Brute-force/credential stuffing belgisi — hisobni vaqtincha bloklash kerak edi." },
  { time: '02:18', hour: 0.13, source: 'Auth', event: "admin@company.uz akkauntga muvaffaqiyatli login (yangi IP: 185.XX.XX.42)", severity: 'critical', shouldAlert: true, alertReason: "Admin akkauntga noma'lum IP dan kirish — MFA talab qilish va darhol xabar berish kerak edi." },
  { time: '02:20', hour: 0.17, source: 'Admin Panel', event: "Admin panelga kirish — foydalanuvchilar bo'limi ochildi", severity: 'normal', shouldAlert: false },
  { time: '02:25', hour: 0.25, source: 'Admin Panel', event: "\"Barcha foydalanuvchilarni eksport\" tugmasi bosildi", severity: 'critical', shouldAlert: true, alertReason: "Ommaviy eksport — 2-bosqichli tasdiqlash va hajm cheklovi kerak edi." },
  { time: '02:30', hour: 0.33, source: 'Database', event: "SELECT * FROM users — 15,000,000 qator so'raldi", severity: 'critical', shouldAlert: true, alertReason: "Butun jadvalni o'qish — anomal hajm sifatida SIEM tomonidan belgilanishi kerak edi." },
  { time: '02:35', hour: 0.42, source: 'Server', event: "CSV fayl yaratilmoqda — hajmi: 2.1 GB", severity: 'critical', shouldAlert: true, alertReason: "Katta hajmli fayl eksporti — avtomatik bloklash va xabar berish kerak edi." },
  { time: '03:10', hour: 1, source: 'Network', event: "Tashqi IP ga 2.1 GB fayl yuborilmoqda", severity: 'critical', shouldAlert: true, alertReason: "Katta hajmli ma'lumot tashqi manzilga — Data Loss Prevention (DLP) tizimi to'xtatishi kerak edi." },
  { time: '04:00', hour: 1.8, source: 'Auth', event: "admin@company.uz chiqdi (logout)", severity: 'normal', shouldAlert: false },
  { time: '08:00', hour: 5.8, source: 'System', event: "Ish kuni boshlandi — oddiy login'lar", severity: 'normal', shouldAlert: false },
  { time: '12:00', hour: 9.8, source: 'System', event: "Kundalik operatsiyalar — hech kim g'ayritabiiy narsa sezmadi", severity: 'normal', shouldAlert: false },
  { time: '+48 soat', hour: 48, source: 'SIEM', event: "Anomaliya aniqlandi — 48 soat oldingi eksport bayroqchasi (flag)", severity: 'suspicious', shouldAlert: false },
]

const SLIDER_MARKS = [0, 0.13, 0.17, 0.33, 0.42, 1, 1.8, 5.8, 9.8, 48]

const defenses = [
  {
    id: 'mfa',
    name: "MFA (Ko'p bosqichli tasdiqlash)",
    description: "Login qilganda paroldan tashqari ikkinchi tasdiqlash (SMS, ilova) talab qilish.",
  },
  {
    id: 'rate-limit',
    name: 'Tezlik cheklovi (Rate Limiting)',
    description: "Qisqa vaqtda ko'p urinishni avtomatik to'xtatish.",
  },
  {
    id: 'rbac',
    name: "RBAC (Rol bo'yicha ruxsat)",
    description: "Har bir foydalanuvchiga faqat kerakli huquqlarni berish.",
  },
  {
    id: 'audit',
    name: 'Audit loglari',
    description: "Barcha muhim harakatlarni (login, eksport, o'zgartirish) qayd qilish.",
  },
  {
    id: 'siem',
    name: 'SIEM (Xavfsizlik monitoringi)',
    description: "Loglarni real-time tahlil qilib, anomaliyalarni darhol aniqlash va xabar berish.",
  },
]

export default function SimLogs() {
  const [sliderValue, setSliderValue] = useState(0)
  const [selectedAlerts, setSelectedAlerts] = useState<Set<number>>(new Set())
  const [showFeedback, setShowFeedback] = useState(false)

  const visibleLogs = useMemo(
    () => syntheticLogs.filter(log => log.hour <= sliderValue),
    [sliderValue]
  )

  const toggleAlert = (index: number) => {
    setSelectedAlerts(prev => {
      const next = new Set(prev)
      if (next.has(index)) next.delete(index)
      else next.add(index)
      return next
    })
    setShowFeedback(false)
  }

  const checkAnswers = () => {
    setShowFeedback(true)
  }

  const correctAlerts = syntheticLogs
    .map((log, i) => ({ log, i }))
    .filter(({ log }) => log.shouldAlert)

  const getSliderDisplay = (val: number) => {
    if (val <= 2) return `02:${String(Math.round(10 + val * 30)).padStart(2, '0')}`
    if (val <= 10) return `${String(Math.round(2 + val)).padStart(2, '0')}:00`
    return `+${Math.round(val)} soat`
  }

  const severityStyles = {
    normal: 'border-l-emerald-400 bg-emerald-500/5',
    suspicious: 'border-l-amber-400 bg-amber-500/5',
    critical: 'border-l-red-400 bg-red-500/5',
  }

  const severityLabels = {
    normal: { text: 'Normal', cls: 'bg-emerald-500/20 text-emerald-400' },
    suspicious: { text: 'Shubhali', cls: 'bg-amber-500/20 text-amber-400' },
    critical: { text: 'Kritik', cls: 'bg-red-500/20 text-red-400' },
  }

  return (
    <div className="space-y-6">
      <PageHeader
        icon={ScrollText}
        iconColor="amber"
        title="Simulyatsiya 1: Loglar va kech aniqlash"
        subtitle="Sun'iy loglar orqali hujumni qadam-baqadam kuzating"
      />

      <GlassCard variant="info">
        <div className="flex items-start gap-3">
          <Info size={20} className="text-info shrink-0 mt-0.5" />
          <p className="text-sm text-text-secondary">
            <strong className="text-text-primary">Topshiriq:</strong> Vaqt slayderini surish orqali sun'iy loglarni ko'ring.
            Keyin «Alert kerak» tugmasi bilan qaysi loglarda ogohlantirish bo'lishi kerak bo'lganini belgilang.
            Barcha loglar sun'iy (synthetic) — hech qanday real tizim ma'lumoti yo'q.
          </p>
        </div>
      </GlassCard>

      {/* Time slider */}
      <GlassCard>
        <h2 className="text-sm font-semibold text-text-secondary uppercase tracking-wider mb-3">Vaqt slayderi</h2>
        <div className="flex justify-between text-xs text-text-muted mb-2">
          <span>02:10</span>
          <span className="font-semibold text-text-primary text-sm">{getSliderDisplay(sliderValue)}</span>
          <span>+48 soat</span>
        </div>
        <input
          type="range"
          min={0}
          max={48}
          step={0.01}
          value={sliderValue}
          onChange={e => setSliderValue(Number(e.target.value))}
          className="w-full h-2 rounded-lg appearance-none cursor-pointer accent-accent"
          style={{ background: `linear-gradient(to right, var(--accent) ${(sliderValue / 48) * 100}%, var(--glass-border) ${(sliderValue / 48) * 100}%)` }}
        />
        <div className="flex gap-2 mt-2 flex-wrap">
          {SLIDER_MARKS.map(mark => (
            <button
              key={mark}
              onClick={() => setSliderValue(mark)}
              className={`text-[10px] px-2 py-0.5 rounded-full border transition-all ${
                sliderValue >= mark
                  ? 'border-accent/50 bg-accent/10 text-accent'
                  : 'border-glass-border bg-bg-surface text-text-muted hover:border-accent/30'
              }`}
            >
              {mark < 2 ? `02:${String(Math.round(10 + mark * 30)).padStart(2, '0')}` : mark < 10 ? `${Math.round(2 + mark)}:00` : `+${mark}s`}
            </button>
          ))}
        </div>
      </GlassCard>

      {/* Log stream */}
      <GlassCard>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-semibold text-text-secondary uppercase tracking-wider">Sun'iy loglar oqimi</h2>
          <span className="text-xs text-text-muted">{visibleLogs.length} / {syntheticLogs.length} log</span>
        </div>

        <div className="space-y-2 max-h-[500px] overflow-y-auto pr-1">
          {visibleLogs.length === 0 && (
            <p className="text-sm text-text-muted text-center py-8">Slayerni surish orqali loglarni ko'ring</p>
          )}
          {visibleLogs.map((log, i) => {
            const globalIndex = syntheticLogs.indexOf(log)
            const isSelected = selectedAlerts.has(globalIndex)
            const sev = severityLabels[log.severity]

            return (
              <div
                key={i}
                className={`border-l-4 ${severityStyles[log.severity]} border border-glass-border rounded-xl p-3 transition-all ${
                  isSelected ? 'ring-2 ring-warning/50' : ''
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className="shrink-0 space-y-1">
                    <span className="block font-mono text-xs text-text-muted">{log.time}</span>
                    <span className={`block text-[10px] px-1.5 py-0.5 rounded-full font-medium ${sev.cls}`}>{sev.text}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="text-xs font-semibold text-accent">{log.source}</span>
                    <p className="text-sm text-text-primary mt-0.5">{log.event}</p>
                  </div>
                  <button
                    onClick={() => toggleAlert(globalIndex)}
                    className={`shrink-0 text-xs px-2 py-1 rounded-lg border transition-all ${
                      isSelected
                        ? 'border-warning bg-warning/20 text-warning'
                        : 'border-glass-border bg-bg-surface text-text-muted hover:border-warning/50'
                    }`}
                  >
                    <AlertTriangle size={12} className="inline mr-1" />
                    {isSelected ? 'Belgilandi' : 'Alert kerak'}
                  </button>
                </div>

                {/* Feedback */}
                {showFeedback && (
                  <div className={`mt-2 p-2 rounded-lg text-xs ${
                    log.shouldAlert && isSelected
                      ? 'bg-success/10 border border-success/20'
                      : log.shouldAlert && !isSelected
                        ? 'bg-danger/10 border border-danger/20'
                        : !log.shouldAlert && isSelected
                          ? 'bg-warning/10 border border-warning/20'
                          : ''
                  }`}>
                    {log.shouldAlert && isSelected && (
                      <p className="text-success flex items-center gap-1">
                        <CheckCircle2 size={12} /> To'g'ri! {log.alertReason}
                      </p>
                    )}
                    {log.shouldAlert && !isSelected && (
                      <p className="text-danger flex items-center gap-1">
                        <XCircle size={12} /> Bu yerda alert bo'lishi kerak edi! {log.alertReason}
                      </p>
                    )}
                    {!log.shouldAlert && isSelected && (
                      <p className="text-warning flex items-center gap-1">
                        <AlertTriangle size={12} /> Bu oddiy faoliyat — alert shart emas.
                      </p>
                    )}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </GlassCard>

      {/* Check button */}
      {visibleLogs.length > 0 && (
        <div className="flex justify-center">
          <GlowButton onClick={checkAnswers}>
            Javoblarni tekshirish
          </GlowButton>
        </div>
      )}

      {/* Score */}
      {showFeedback && (
        <GlassCard variant={selectedAlerts.size > 0 ? 'success' : 'warning'}>
          <div className="flex items-start gap-3">
            <Shield size={20} className="text-success shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-text-primary mb-2">Natija</h3>
              <p className="text-sm text-text-secondary">
                Siz {selectedAlerts.size} ta logni belgiladingiz.
                To'g'ri javoblar: {correctAlerts.filter(({ i }) => selectedAlerts.has(i)).length} / {correctAlerts.length}.
              </p>
            </div>
          </div>
        </GlassCard>
      )}

      {/* Recommended defenses */}
      <GlassCard>
        <h2 className="text-sm font-semibold text-text-secondary uppercase tracking-wider mb-3">Tavsiya etiladigan himoya choralari</h2>
        <div className="space-y-3">
          {defenses.map(d => (
            <div key={d.id} className="bg-bg-surface border border-glass-border rounded-xl p-3 flex items-start gap-3">
              <Shield size={16} className="text-accent shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-text-primary text-sm">{d.name}</p>
                <p className="text-xs text-text-secondary mt-0.5">{d.description}</p>
              </div>
            </div>
          ))}
        </div>
      </GlassCard>
    </div>
  )
}
