import { Route, Lightbulb, BookOpen, Tag, Theater, HelpCircle, Clock, ArrowRight } from 'lucide-react'
import GlassCard from '../ui/GlassCard'
import PageHeader from '../ui/PageHeader'
import { useState } from 'react'

interface AttackStep {
  step: number
  title: string
  description: string
  prevention: string
}

const attackSteps: AttackStep[] = [
  {
    step: 1,
    title: "Reconnaissance (Razvedka) — ma'lumot yig'ish",
    description: "Hujumchi kompaniya haqida ochiq ma'lumotlarni yig'adi: xodimlar ismlari, email formatlari, qaysi texnologiyalar ishlatilishi.",
    prevention: "Ochiq ma'lumotlarni kamaytirish, xodimlarni ijtimoiy muhandislik (social engineering) haqida o'qitish.",
  },
  {
    step: 2,
    title: "Credential Stuffing (Hisob ma'lumotlarini sinash)",
    description: "Boshqa saytlardan sizgan email:parol juftliklarini sinab, tizimga kirishga harakat qiladi. 400+ login urinish qilindi.",
    prevention: "MFA (Ko'p bosqichli tasdiqlash), tezlik cheklovi (rate limiting), hisobni bloklash siyosati.",
  },
  {
    step: 3,
    title: "Initial Access (Dastlabki kirish)",
    description: "Hujumchi bitta xodimning parolini topdi va admin akkauntga kirdi. MFA yoqilmagan edi.",
    prevention: "MFA majburiy qilish, noma'lum qurilmalardan kirishni bloklash.",
  },
  {
    step: 4,
    title: "Privilege Escalation (Huquqlarni oshirish)",
    description: "Admin akkaunt orqali barcha foydalanuvchi ma'lumotlariga kirish huquqi qo'lga kiritildi.",
    prevention: "RBAC (Rol bo'yicha ruxsat) — eng kam huquq printsipi, admin huquqlarini cheklash.",
  },
  {
    step: 5,
    title: "Data Exfiltration (Ma'lumotlarni olib chiqish)",
    description: "15 million foydalanuvchi yozuvi CSV formatda eksport qilindi. Hech qanday ogohlantirish bo'lmadi.",
    prevention: "Eksport uchun 2-bosqichli tasdiqlash, hajm cheklovi, audit loglari, real-time alert.",
  },
  {
    step: 6,
    title: "Covering Tracks (Izlarni yashirish)",
    description: "Hujumchi oddiy harakatlarni davom ettirib, shubha uyg'otmaslikka harakat qildi.",
    prevention: "Tamper-proof (o'zgartirib bo'lmaydigan) loglar, SIEM (xavfsizlik monitoringi) yordamida anomaliya aniqlash.",
  },
]

const terms = [
  {
    en: 'Reconnaissance',
    uz: 'Razvedka',
    def: "Hujumdan oldin nishon haqida ma'lumot yig'ish bosqichi.",
    example: "Xaker LinkedIn'dan kompaniya xodimlarining email formatlarini o'rganadi.",
    mistake: "Bu faqat texnik jarayon deb o'ylash — aslida ijtimoiy tarmoqlar ham razvedka manbai.",
  },
  {
    en: 'Privilege Escalation',
    uz: 'Huquqlarni oshirish',
    def: "Oddiy foydalanuvchi huquqlaridan boshqaruvchi (admin) huquqlariga o'tish.",
    example: "Oddiy xodim akkauntidan admin paneliga kirish.",
    mistake: "Faqat texnik zaiflik orqali bo'ladi deb o'ylash — ko'pincha zaif parollar yoki noto'g'ri sozlangan huquqlar sabab.",
  },
  {
    en: 'Data Exfiltration',
    uz: "Ma'lumotlarni olib chiqish",
    def: "Maxfiy ma'lumotlarni ruxsatsiz tarzda tizimdan tashqariga chiqarish.",
    example: "15 million qator foydalanuvchi jadvalini CSV faylga eksport qilish.",
    mistake: "Faqat katta fayllar orqali bo'ladi deb o'ylash — kichik, ko'p marta eksport ham exfiltration hisoblanadi.",
  },
  {
    en: 'Least Privilege Principle',
    uz: 'Eng kam huquq printsipi',
    def: "Har bir foydalanuvchiga faqat o'z ishi uchun zarur bo'lgan minimal huquqlarni berish.",
    example: "Buxgalter faqat moliya bo'limini ko'radi, texnik bo'limni emas.",
    mistake: "Qulaylik uchun hamma xodimga admin huquqi berish — bu eng keng tarqalgan xato.",
  },
]

const quizQuestions = [
  {
    q: "Hujumning qaysi bosqichida MFA eng samarali bo'lgan bo'lardi?",
    options: [
      'Razvedka bosqichida',
      'Tizimga dastlabki kirish bosqichida',
      "Ma'lumotlarni eksport qilish bosqichida",
    ],
    correct: 1,
    explanation: "MFA dastlabki kirish bosqichida eng samarali — chunki parolni bilgan bo'lsa ham, ikkinchi tasdiqlash (SMS, ilova) kerak bo'ladi.",
  },
  {
    q: "'Eng kam huquq printsipi' qanday yordam bergan bo'lardi?",
    options: [
      "Hujumchi umuman kira olmagan bo'lardi",
      "Hujumchi kirsa ham, barcha ma'lumotlarga kira olmagan bo'lardi",
      "Tizim tezroq ishlagan bo'lardi",
    ],
    correct: 1,
    explanation: "Agar admin akkauntda faqat kerakli ma'lumotlarga kirish huquqi bo'lsa, hujumchi barcha 15 million yozuvni eksport qila olmagan bo'lardi.",
  },
  {
    q: "Hujumchi izlarini yashirishga harakat qilgan. Buni qanday oldini olish mumkin?",
    options: [
      "Parollarni tez-tez o'zgartirish",
      "Tamper-proof (o'zgartirib bo'lmaydigan) loglar va SIEM monitoringi",
      "Internetni o'chirish",
    ],
    correct: 1,
    explanation: "O'zgartirib bo'lmaydigan loglar va SIEM monitoringi hujumchining izlarini yashirishiga yo'l qo'ymaydi va anomaliyalarni tez aniqlaydi.",
  },
]

export default function IncidentHowItHappens() {
  const [answers, setAnswers] = useState<Record<number, number | null>>({})
  const [showResults, setShowResults] = useState<Record<number, boolean>>({})

  const handleAnswer = (qi: number, ai: number) => {
    setAnswers(prev => ({ ...prev, [qi]: ai }))
    setShowResults(prev => ({ ...prev, [qi]: true }))
  }

  return (
    <div className="space-y-6">
      <PageHeader
        icon={Route}
        iconColor="red"
        title="Qanday yuz berishi mumkin?"
        subtitle="Sabab yo'nalishlari — hujumning bosqichma-bosqich tahlili"
      />

      {/* 1 jumlada */}
      <GlassCard variant="accent">
        <div className="flex items-start gap-3">
          <Lightbulb size={20} className="text-accent shrink-0 mt-0.5" />
          <div>
            <h2 className="text-sm font-semibold text-text-secondary uppercase tracking-wider mb-1">1 jumlada</h2>
            <p className="text-text-primary leading-relaxed">
              Hujum 6 ta bosqichdan iborat: razvedka, parollarni sinash, kirish, huquq oshirish,
              ma'lumotlarni olib chiqish va izlarni yashirish — har birida himoya imkoniyati bor edi.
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
                Hujum birdaniga sodir bo'lmaydi — u bir necha bosqichdan iborat zanjir. Har bir bosqichda
                himoya chorasi bo'lsa, zanjir uziladi va hujum to'xtaydi.
              </p>
              <p>
                Bu yondashuvga <strong>Defense in Depth (Chuqur himoya)</strong> deyiladi — ya'ni bir necha
                qatlam himoya. Bitta qatlam buzilsa ham, keyingisi to'xtadi.
              </p>
              <p>
                Quyida hujumning har bir bosqichi va har birida qanday himoya chorasi bu hodisani
                to'xtatishi mumkin bo'lgani ko'rsatilgan.
              </p>
            </div>
          </div>
        </div>
      </GlassCard>

      {/* Attack steps visual */}
      <GlassCard>
        <h2 className="text-sm font-semibold text-text-secondary uppercase tracking-wider mb-4">Hujum zanjiri</h2>
        <div className="space-y-3">
          {attackSteps.map((step, i) => (
            <div key={i}>
              <div className="bg-bg-surface border border-glass-border rounded-xl p-4">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-7 h-7 bg-danger/20 rounded-lg flex items-center justify-center shrink-0">
                    <span className="text-xs font-bold text-danger">{step.step}</span>
                  </div>
                  <h3 className="font-semibold text-text-primary text-sm">{step.title}</h3>
                </div>
                <p className="text-sm text-text-secondary ml-9">{step.description}</p>
                <div className="ml-9 mt-2 p-2 bg-success/5 border border-success/20 rounded-lg">
                  <p className="text-xs text-success font-medium">Himoya chorasi: {step.prevention}</p>
                </div>
              </div>
              {i < attackSteps.length - 1 && (
                <div className="flex justify-center py-1">
                  <ArrowRight size={16} className="text-text-muted rotate-90" />
                </div>
              )}
            </div>
          ))}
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
                <strong>Ssenariy:</strong> O'g'ri uyingizga kirishni rejalashtiradi. Avval u ko'chadan kuzatadi (razvedka),
                keyin zaxira kalitni topadi (credential stuffing), eshikni ochadi (dastlabki kirish),
                seyfni ham ochadi (huquq oshirish), hujjatlarni oladi (exfiltration), va hech narsa
                bo'lmagandek chiqib ketadi (izlarni yashirish).
              </p>
              <p>
                Agar eshikda kamera (monitoring), seyfda barmoq izi (MFA), va qo'shni xabar
                bersa (alert) — zanjirning istalgan joyida to'xtagan bo'lardi.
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
              Hujum 6 bosqichli zanjir. Har bir bosqichda to'g'ri himoya chorasi zanjirni uzadi.
              MFA — kirishni to'xtatadi, RBAC — huquqni cheklaydi, SIEM — anomaliyani aniqlaydi.
              Chuqur himoya (Defense in Depth) — bir necha qatlam bir-birini to'ldiradi.
            </p>
          </div>
        </div>
      </GlassCard>
    </div>
  )
}
