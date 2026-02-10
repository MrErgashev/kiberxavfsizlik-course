import { useState, useMemo } from 'react'
import { Timer, AlertTriangle, Shield, Eye } from 'lucide-react'

interface LogEntry {
  hour: number
  source: string
  event: string
  severity: 'normal' | 'suspicious' | 'malicious'
}

const syntheticLogs: LogEntry[] = [
  { hour: 0, source: 'Web Server', event: 'Server ishga tushdi, barcha xizmatlar normal', severity: 'normal' },
  { hour: 2, source: 'Firewall', event: '142 ta oddiy so\'rov filtrlandi', severity: 'normal' },
  { hour: 5, source: 'Auth Service', event: '23 ta muvaffaqiyatli login', severity: 'normal' },
  { hour: 8, source: 'Database', event: 'Kundalik backup muvaffaqiyatli tugadi', severity: 'normal' },
  { hour: 10, source: 'Web Server', event: 'Oddiy trafik - 500 so\'rov/soat', severity: 'normal' },
  { hour: 12, source: 'Firewall', event: 'Noma\'lum IP dan port skanerlash aniqlandi', severity: 'suspicious' },
  { hour: 13, source: 'Auth Service', event: 'admin akkauntga 15 ta noto\'g\'ri parol urinishi', severity: 'suspicious' },
  { hour: 14, source: 'Web Server', event: 'SQL injection urinishi: /api/users?id=1 OR 1=1', severity: 'malicious' },
  { hour: 16, source: 'Auth Service', event: 'admin akkauntga kirish - noma\'lum IP (192.168.5.99)', severity: 'malicious' },
  { hour: 18, source: 'Database', event: 'Katta hajmda ma\'lumot o\'qish (users jadvali - 50,000 qator)', severity: 'malicious' },
  { hour: 20, source: 'Web Server', event: '/admin/export endpointiga 12 ta so\'rov', severity: 'malicious' },
  { hour: 24, source: 'Firewall', event: 'Tashqi serverga katta fayl yuborilmoqda (2.3 GB)', severity: 'malicious' },
  { hour: 28, source: 'Web Server', event: 'Oddiy trafik davom etmoqda', severity: 'normal' },
  { hour: 32, source: 'Auth Service', event: 'Xodimlar normal login qilmoqda', severity: 'normal' },
  { hour: 36, source: 'Monitoring', event: 'Barcha ko\'rsatkichlar normal ko\'rinmoqda', severity: 'normal' },
  { hour: 40, source: 'Database', event: 'Oddiy so\'rovlar, hech qanday anomaliya yo\'q', severity: 'normal' },
  { hour: 44, source: 'Web Server', event: 'Trafik hajmi biroz oshdi (800 so\'rov/soat)', severity: 'normal' },
  { hour: 48, source: 'SOC Team', event: 'SIEM ogohlantirish: 36 soat oldingi anomaliya aniqlandi!', severity: 'suspicious' },
  { hour: 50, source: 'SOC Team', event: 'Tekshiruv boshlandi - admin akkount buzilgan', severity: 'malicious' },
  { hour: 52, source: 'SOC Team', event: 'Ma\'lumot oqishi tasdiqlandi: 50,000 foydalanuvchi ma\'lumoti', severity: 'malicious' },
  { hour: 54, source: 'IT Team', event: 'Buzilgan akkount bloklandi, parollar qayta tiklandi', severity: 'normal' },
  { hour: 60, source: 'Management', event: 'Hodisa to\'liq tahlil qilinmoqda', severity: 'normal' },
  { hour: 66, source: 'SOC Team', event: 'Yangi monitoring qoidalari qo\'shildi', severity: 'normal' },
  { hour: 72, source: 'System', event: 'Tizim to\'liq tiklanildi, yangi himoya choralari joriy etildi', severity: 'normal' },
]

const ATTACK_START = 12
const DETECTION_POINT = 48

const severityColors = {
  normal: 'bg-green-100 text-green-700 border-green-200',
  suspicious: 'bg-yellow-100 text-yellow-700 border-yellow-200',
  malicious: 'bg-red-100 text-red-700 border-red-200',
}

const severityLabels = {
  normal: 'Normal',
  suspicious: 'Shubhali',
  malicious: 'Zararli',
}

export default function TimelineIncident() {
  const [currentHour, setCurrentHour] = useState(0)

  const visibleLogs = useMemo(
    () => syntheticLogs.filter(log => log.hour <= currentHour),
    [currentHour]
  )

  const detectionGap = currentHour >= DETECTION_POINT ? DETECTION_POINT - ATTACK_START : null

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
          <Timer size={24} className="text-blue-600" />
          Hodisa vaqt chizig'i
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Slayerni surish orqali server loglarini ko'ring. Hujum qachon boshlangan va qachon aniqlangan?
        </p>
      </div>

      {/* Timeline slider */}
      <div className="bg-white border border-slate-200 rounded-xl p-5">
        <div className="flex justify-between text-sm text-slate-500 mb-2">
          <span>0 soat</span>
          <span className="font-semibold text-slate-800">Hozir: {currentHour} soat</span>
          <span>72 soat</span>
        </div>
        <div className="relative">
          <input
            type="range"
            min={0}
            max={72}
            value={currentHour}
            onChange={e => setCurrentHour(Number(e.target.value))}
            className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
          />
          {/* Attack & detection markers */}
          <div className="relative h-6 mt-1">
            <div
              className="absolute text-xs text-red-600 font-semibold"
              style={{ left: `${(ATTACK_START / 72) * 100}%`, transform: 'translateX(-50%)' }}
            >
              <AlertTriangle size={12} className="inline" /> Hujum
            </div>
            <div
              className="absolute text-xs text-blue-600 font-semibold"
              style={{ left: `${(DETECTION_POINT / 72) * 100}%`, transform: 'translateX(-50%)' }}
            >
              <Eye size={12} className="inline" /> Aniqlash
            </div>
          </div>
        </div>
      </div>

      {/* Detection gap alert */}
      {detectionGap !== null && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-start gap-3">
          <AlertTriangle size={20} className="text-red-500 shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold text-red-700">Aniqlash oralig'i: {detectionGap} soat!</p>
            <p className="text-sm text-red-600 mt-1">
              Hujum {ATTACK_START}-soatda boshlangan, lekin faqat {DETECTION_POINT}-soatda aniqlangan.
              Bu vaqt ichida tajovuzkor ma'lumotlarni o'g'irlab ulgugan.
            </p>
          </div>
        </div>
      )}

      {/* Key insight */}
      {currentHour >= DETECTION_POINT && (
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 flex items-start gap-3">
          <Shield size={20} className="text-blue-500 shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold text-blue-700">Xulosa</p>
            <p className="text-sm text-blue-600 mt-1">
              Real-time monitoring va avtomatik ogohlantirish tizimlari (SIEM) aniqlash vaqtini
              soatlardan daqiqalargacha qisqartirishi mumkin. Tez aniqlash = kamroq zarar.
            </p>
          </div>
        </div>
      )}

      {/* Log entries */}
      <div className="space-y-2">
        {visibleLogs.map((log, i) => (
          <div
            key={i}
            className={`border rounded-lg p-3 flex items-start gap-3 text-sm ${severityColors[log.severity]}`}
          >
            <span className="font-mono text-xs shrink-0 w-12">{log.hour}:00</span>
            <span className="font-semibold shrink-0 w-24">{log.source}</span>
            <span className="flex-1">{log.event}</span>
            <span className="text-xs font-medium shrink-0">{severityLabels[log.severity]}</span>
          </div>
        ))}
        {visibleLogs.length === 0 && (
          <p className="text-sm text-slate-400 text-center py-4">Slayerni surish orqali loglarni ko'ring</p>
        )}
      </div>
    </div>
  )
}
