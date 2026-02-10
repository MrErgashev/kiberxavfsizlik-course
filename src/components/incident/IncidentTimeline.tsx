import { CalendarClock, Lightbulb, BookOpen, Tag, Theater, HelpCircle, Clock } from 'lucide-react'
import GlassCard from '../ui/GlassCard'
import PageHeader from '../ui/PageHeader'
import { useState } from 'react'

interface TimelineEvent {
  time: string
  title: string
  description: string
  type: 'normal' | 'attack' | 'detection' | 'response'
}

const events: TimelineEvent[] = [
  { time: 'T-0 (Dushanba, 02:10)', title: "Credential Stuffing (Hisob ma'lumotlarini sinash) hujumi boshlanadi", description: "Hujumchi boshqa saytlardan sizgan parollar ro'yxatini ishlatib, tizimga kirishga harakat qiladi. 400+ login urinish qilindi.", type: 'attack' },
  { time: 'T+10 daqiqa (02:20)', title: 'Admin akkauntga kirish', description: "Hujumchi bitta xodimning qayta ishlatiladigan parolini topdi va admin akkauntga kirdi. MFA (Ko'p bosqichli tasdiqlash) yoqilmagan edi.", type: 'attack' },
  { time: 'T+25 daqiqa (02:35)', title: "Ma'lumotlar eksporti boshlanadi", description: "Hujumchi admin paneldan foydalanuvchilar jadvalini CSV formatda eksport qila boshladi. Bir vaqtning o'zida bir nechta so'rov yuborildi.", type: 'attack' },
  { time: 'T+2 soat (04:10)', title: 'Eksport tugaydi — 15 million yozuv', description: "Barcha foydalanuvchilar ma'lumoti (ism, telefon, manzil, email) muvaffaqiyatli yuklab olindi. Tizim hech qanday ogohlantirish (alert) bermadi.", type: 'attack' },
  { time: 'T+6 soat (08:00)', title: 'Ish kuni boshlanadi', description: "Xodimlar ishga keladi. Hech kim g'ayrioddiy narsa sezmaydi, chunki loglar faqat haftalik tekshiriladi.", type: 'normal' },
  { time: 'T+48 soat (Chorshanba, 02:10)', title: 'SIEM (Xavfsizlik monitoringi) ogohlantirish beradi', description: "Monitoring tizimi 48 soat oldingi anomal eksportni aniqlaydi. SOC (Xavfsizlik operatsiyalari markazi) jamoasi xabar oladi.", type: 'detection' },
  { time: 'T+50 soat', title: 'Tekshiruv boshlanadi', description: "SOC jamoasi loglarni tahlil qiladi. Admin akkauntga noma'lum IP dan kirilganini aniqlaydi.", type: 'response' },
  { time: 'T+52 soat', title: 'Buzilgan akkount bloklanadi', description: "Admin akkaunt darhol bloklanadi. Barcha parollar qayta tiklanadi. Tizimga kirishlar vaqtincha cheklanadi.", type: 'response' },
  { time: 'T+72 soat', title: 'Rasmiy hisobot', description: "Kompaniya ma'lumotlar sizishi haqida rasmiy bayonot chiqaradi. Regulyator (tartibga soluvchi organ) xabardor qilinadi.", type: 'response' },
  { time: 'T+2 hafta', title: "Himoya choralari joriy etiladi", description: "MFA majburiy qilinadi, tezlik cheklovi o'rnatiladi, real-time monitoring yoqiladi, RBAC (Rol bo'yicha ruxsat) qayta ko'rib chiqiladi.", type: 'response' },
]

const typeStyles = {
  normal: 'border-l-slate-400 bg-bg-surface',
  attack: 'border-l-danger bg-danger/5',
  detection: 'border-l-warning bg-warning/5',
  response: 'border-l-success bg-success/5',
}

const typeLabels = {
  normal: 'Oddiy',
  attack: 'Hujum',
  detection: 'Aniqlash',
  response: 'Javob',
}

const typeDotColors = {
  normal: 'bg-slate-400',
  attack: 'bg-danger',
  detection: 'bg-warning',
  response: 'bg-success',
}

const terms = [
  {
    en: 'Credential Stuffing',
    uz: "Hisob ma'lumotlarini sinash",
    def: "Boshqa saytlardan sizgan parol/email juftliklarini sinab, tizimga kirishga urinish.",
    example: "Xaker 100,000 ta email:parol juftligini sinab, 50 tasida muvaffaqiyat qozonadi.",
    mistake: "Bu brute-force (qo'pol kuch bilan sinash) bilan bir xil deb o'ylash — aslida credential stuffing real parollarni sinaydi.",
  },
  {
    en: 'SIEM',
    uz: 'Xavfsizlik monitoringi',
    def: "Barcha tizim loglarini yig'ib, anomaliyalarni (g'ayritabiiy harakatlarni) avtomatik aniqlaydigan tizim.",
    example: "SIEM tizimi tungi 2 da 15 million qator eksportni shubhali deb belgilaydi.",
    mistake: "SIEM o'rnatilgani bilan real-time sozlanmasa, hodisani kunlar o'tgach aniqlaydi.",
  },
  {
    en: 'SOC (Security Operations Center)',
    uz: 'Xavfsizlik operatsiyalari markazi',
    def: "24/7 tizimlar xavfsizligini kuzatib, hodisalarga javob beradigan maxsus jamoa.",
    example: "SOC jamoasi ogohlantirish olgach, 2 soat ichida buzilgan akkauntni blokladi.",
    mistake: "SOC faqat katta kompaniyalarga kerak deb o'ylash — aslida kichik kompaniyalar ham outsource qilishi mumkin.",
  },
]

const quizQuestions = [
  {
    q: "Hujumchi tizimga qanday kirgan?",
    options: [
      "Zero-day (noma'lum zaiflik) orqali",
      "Boshqa saytlardan sizgan parolni sinab (credential stuffing)",
      "Ichki xodim parolni bergan",
    ],
    correct: 1,
    explanation: "Hujumchi boshqa saytlardan sizgan parollar ro'yxatini sinab, xodimning qayta ishlatiladigan parolini topgan.",
  },
  {
    q: "Hodisa necha soatdan keyin aniqlangan?",
    options: ['6 soat', '24 soat', '48 soat'],
    correct: 2,
    explanation: "Hodisa 48 soatdan keyin SIEM (xavfsizlik monitoringi) tizimi orqali aniqlangan. Bu vaqt ichida barcha ma'lumotlar allaqachon eksport qilingan edi.",
  },
]

export default function IncidentTimeline() {
  const [answers, setAnswers] = useState<Record<number, number | null>>({})
  const [showResults, setShowResults] = useState<Record<number, boolean>>({})

  const handleAnswer = (qi: number, ai: number) => {
    setAnswers(prev => ({ ...prev, [qi]: ai }))
    setShowResults(prev => ({ ...prev, [qi]: true }))
  }

  return (
    <div className="space-y-6">
      <PageHeader
        icon={CalendarClock}
        iconColor="amber"
        title="Xronologiya (Vaqt jadvali)"
        subtitle="Hodisa qanday bosqichma-bosqich sodir bo'lgani"
      />

      {/* 1 jumlada */}
      <GlassCard variant="accent">
        <div className="flex items-start gap-3">
          <Lightbulb size={20} className="text-accent shrink-0 mt-0.5" />
          <div>
            <h2 className="text-sm font-semibold text-text-secondary uppercase tracking-wider mb-1">1 jumlada</h2>
            <p className="text-text-primary leading-relaxed">
              Hujum soat 02:10 da boshlandi, 2 soat ichida 15 million yozuv o'g'irlandi, lekin faqat
              48 soatdan keyin aniqlandi — chunki real-time monitoring sozlanmagan edi.
            </p>
          </div>
        </div>
      </GlassCard>

      {/* Oddiy tushuntirish */}
      <GlassCard>
        <div className="flex items-start gap-3">
          <BookOpen size={20} className="text-accent shrink-0 mt-0.5" />
          <div>
            <h2 className="text-sm font-semibold text-text-secondary uppercase tracking-wider mb-2">Oddiy tushuntirish</h2>
            <div className="text-text-primary leading-relaxed space-y-2">
              <p>
                Bu xronologiya hujumning har bir bosqichini vaqt bo'yicha ko'rsatadi. Biz ko'ramiz:
                hujumchi qachon kirgan, qancha vaqtda ma'lumotlarni olgan, va tizim buni qachon sezgan.
              </p>
              <p>
                Eng muhim ko'rsatkich — <strong>aniqlash oralig'i (detection gap)</strong>. Bu hodisada
                aniqlash oralig'i 48 soat bo'lgan. Yaxshi himoyalangan tizimlarda bu daqiqalar ichida bo'lishi kerak.
              </p>
              <p>
                Xronologiyani o'rganib, biz qaysi nuqtada qanday himoya chorasi hodisaning oldini
                olishi mumkin bo'lganini tushunamiz.
              </p>
            </div>
          </div>
        </div>
      </GlassCard>

      {/* Visual Timeline */}
      <GlassCard>
        <h2 className="text-sm font-semibold text-text-secondary uppercase tracking-wider mb-4">Hodisa xronologiyasi</h2>
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-3 top-0 bottom-0 w-0.5 bg-glass-border" />

          <div className="space-y-3">
            {events.map((ev, i) => (
              <div key={i} className="relative pl-10">
                {/* Dot */}
                <div className={`absolute left-1.5 top-3 w-3 h-3 rounded-full ${typeDotColors[ev.type]} ring-2 ring-bg-base`} />
                <div className={`border-l-4 ${typeStyles[ev.type]} rounded-xl p-4 border border-glass-border`}>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs font-mono text-text-muted">{ev.time}</span>
                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-semibold ${
                      ev.type === 'attack' ? 'bg-danger/20 text-danger' :
                      ev.type === 'detection' ? 'bg-warning/20 text-warning' :
                      ev.type === 'response' ? 'bg-success/20 text-success' :
                      'bg-slate-200 text-slate-600 dark:bg-slate-700 dark:text-slate-300'
                    }`}>
                      {typeLabels[ev.type]}
                    </span>
                  </div>
                  <p className="font-semibold text-text-primary mt-1 text-sm">{ev.title}</p>
                  <p className="text-sm text-text-secondary mt-1">{ev.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </GlassCard>

      {/* Terminlar */}
      <GlassCard variant="info">
        <div className="flex items-start gap-3">
          <Tag size={20} className="text-info shrink-0 mt-0.5" />
          <div className="w-full">
            <h2 className="text-sm font-semibold text-text-secondary uppercase tracking-wider mb-3">Terminlar</h2>
            <div className="space-y-4">
              {terms.map((t, i) => (
                <div key={i} className="bg-bg-surface rounded-xl p-4 border border-glass-border">
                  <p className="font-semibold text-text-primary">
                    <span className="font-mono text-accent">{t.en}</span>
                    {' '}({t.uz})
                  </p>
                  <p className="text-sm text-text-secondary mt-1">{t.def}</p>
                  <p className="text-sm text-text-muted mt-2">
                    <span className="font-medium text-success">Misol:</span> {t.example}
                  </p>
                  <p className="text-sm text-text-muted mt-1">
                    <span className="font-medium text-warning">Xato:</span> {t.mistake}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </GlassCard>

      {/* Hayotiy misol */}
      <GlassCard variant="warning">
        <div className="flex items-start gap-3">
          <Theater size={20} className="text-warning shrink-0 mt-0.5" />
          <div>
            <h2 className="text-sm font-semibold text-text-secondary uppercase tracking-wider mb-2">Hayotiy misol</h2>
            <div className="text-text-primary leading-relaxed space-y-2">
              <p>
                <strong>Ssenariy:</strong> Uyingizning eshik qulfi buzildi, lekin siz buni 2 kundan keyin bilasiz.
                O'g'ri kirgan, hujjatlaringizni nusxalagan va chiqib ketgan — eshik butunligicha.
              </p>
              <p>
                Agar eshikda kamera bo'lsa, siz 5 daqiqada bilgan bo'lardingiz.
                Xuddi shunday — real-time monitoring 48 soatlik kechikishni daqiqalarga kamaytiradi.
              </p>
            </div>
          </div>
        </div>
      </GlassCard>

      {/* Mini viktorina */}
      <GlassCard variant="purple">
        <div className="flex items-start gap-3">
          <HelpCircle size={20} className="text-purple shrink-0 mt-0.5" />
          <div className="w-full">
            <h2 className="text-sm font-semibold text-text-secondary uppercase tracking-wider mb-3">Mini viktorina</h2>
            <div className="space-y-4">
              {quizQuestions.map((qq, qi) => (
                <div key={qi} className="bg-bg-surface rounded-xl p-4 border border-glass-border">
                  <p className="font-medium text-text-primary mb-3">{qi + 1}. {qq.q}</p>
                  <div className="space-y-2">
                    {qq.options.map((opt, ai) => {
                      const selected = answers[qi] === ai
                      const revealed = showResults[qi]
                      const isCorrect = ai === qq.correct
                      let btnClass = 'border border-glass-border bg-bg-surface hover:border-accent/50'
                      if (revealed && selected && isCorrect) btnClass = 'border-2 border-success bg-success/10'
                      else if (revealed && selected && !isCorrect) btnClass = 'border-2 border-danger bg-danger/10'
                      else if (revealed && isCorrect) btnClass = 'border border-success/50 bg-success/5'

                      return (
                        <button
                          key={ai}
                          onClick={() => !revealed && handleAnswer(qi, ai)}
                          disabled={!!revealed}
                          className={`w-full text-left px-4 py-2.5 rounded-xl text-sm text-text-primary transition-all ${btnClass} disabled:cursor-default`}
                        >
                          {opt}
                        </button>
                      )
                    })}
                  </div>
                  {showResults[qi] && (
                    <div className="mt-3 p-3 bg-accent/5 border border-accent/20 rounded-lg">
                      <p className="text-sm text-text-secondary">{qq.explanation}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </GlassCard>

      {/* 1 daqiqa xulosa */}
      <GlassCard variant="success">
        <div className="flex items-start gap-3">
          <Clock size={20} className="text-success shrink-0 mt-0.5" />
          <div>
            <h2 className="text-sm font-semibold text-text-secondary uppercase tracking-wider mb-1">1 daqiqa xulosa</h2>
            <p className="text-text-primary leading-relaxed">
              Hujum faqat 2 soat davom etdi, lekin aniqlash 48 soat keyin bo'ldi. Agar MFA, real-time
              SIEM va tezlik cheklovi bo'lganda, hujum boshlanishidayoq to'xtatilgan bo'lardi.
              Xronologiyani bilish — himoya kamchiliklarini aniqlashning birinchi qadami.
            </p>
          </div>
        </div>
      </GlassCard>
    </div>
  )
}
