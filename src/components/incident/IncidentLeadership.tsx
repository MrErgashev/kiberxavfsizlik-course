import { Users, Lightbulb, BookOpen, Tag, Theater, HelpCircle, Clock } from 'lucide-react'
import GlassCard from '../ui/GlassCard'
import PageHeader from '../ui/PageHeader'
import { useState } from 'react'

interface ResponsePhase {
  phase: number
  title: string
  who: string
  actions: string[]
  duration: string
}

const responsePhases: ResponsePhase[] = [
  {
    phase: 1,
    title: "Identification (Aniqlash)",
    who: 'SOC jamoasi (Xavfsizlik operatsiyalari markazi)',
    actions: [
      "SIEM (Xavfsizlik monitoringi) ogohlantirishini tekshirish",
      "Loglarni tahlil qilish — kim, qachon, nima qilgan",
      "Hodisa darajasini aniqlash (past / o'rta / yuqori / kritik)",
    ],
    duration: '0-2 soat',
  },
  {
    phase: 2,
    title: "Containment (Izolyatsiya)",
    who: 'IT va SOC jamoasi birgalikda',
    actions: [
      "Buzilgan akkauntni darhol bloklash",
      "Ta'sirlangan tizimlarni tarmoqdan ajratish",
      "Barcha admin parollarini qayta tiklash",
    ],
    duration: '2-6 soat',
  },
  {
    phase: 3,
    title: "Investigation (Tekshiruv)",
    who: 'SOC + Forensics (Raqamli kriminalistika) jamoasi',
    actions: [
      "Hujum manbasi va usulini aniqlash",
      "Qancha ma'lumot sizganini hisoblash",
      "Boshqa buzilgan akkauntlar borligini tekshirish",
    ],
    duration: '6-48 soat',
  },
  {
    phase: 4,
    title: "Notification (Xabardor qilish)",
    who: 'Rahbariyat + Yuridik bo\'lim',
    actions: [
      "Regulyator (tartibga soluvchi organ) ga xabar berish (qonun talabi — ko'p davlatlarda 72 soat ichida)",
      "Ta'sirlangan foydalanuvchilarga xabar berish",
      "Ommaviy bayonot tayyorlash (agar zarur bo'lsa)",
    ],
    duration: '24-72 soat',
  },
  {
    phase: 5,
    title: "Recovery (Tiklash)",
    who: 'IT + DevOps jamoasi',
    actions: [
      "Tizimlarni xavfsiz holatga qaytarish",
      "MFA, RBAC, monitoring kabi yangi himoyalarni joriy etish",
      "Xavfsizlik siyosatlarini yangilash",
    ],
    duration: '1-2 hafta',
  },
  {
    phase: 6,
    title: "Lessons Learned (Xulosa va saboqlar)",
    who: 'Barcha jamoalar + Rahbariyat',
    actions: [
      "Post-mortem (hodisa tahlili) yig'ilishi o'tkazish",
      "Nimalar yaxshi, nimalar yomon ishladi — aniqlash",
      "Kelgusida shu xato takrorlanmasligi uchun reja tuzish",
    ],
    duration: '2-4 hafta',
  },
]

const terms = [
  {
    en: 'Incident Response Plan (IRP)',
    uz: 'Hodisaga javob berish rejasi',
    def: "Xavfsizlik buzilishi sodir bo'lganda kim nima qilishini belgilab beruvchi rasmiy hujjat.",
    example: "IRP da yozilgan: hodisa aniqlansa, 15 daqiqada SOC yetakchisiga xabar bering.",
    mistake: "Rejani faqat yozib qo'yish — uni muntazam mashq qilmaslik eng katta xato.",
  },
  {
    en: 'Forensics',
    uz: 'Raqamli kriminalistika',
    def: "Kompyuter tizimlardagi raqamli dalillarni yig'ish va tahlil qilish jarayoni.",
    example: "Forensik mutaxassis serverning loglarini tahlil qilib, hujumchining IP manzilini aniqladi.",
    mistake: "Hodisa sodir bo'lgach tizimni qayta yuklash (reboot) — bu dalillarni yo'q qiladi.",
  },
  {
    en: 'GDPR / Data Protection Law',
    uz: "Ma'lumotlarni himoya qilish qonuni",
    def: "Shaxsiy ma'lumotlarni qayta ishlash va himoya qilish bo'yicha qonuniy talablar.",
    example: "GDPR talabiga ko'ra, sizish aniqlangach 72 soat ichida regulyatorga xabar berish shart.",
    mistake: "Bu qonunlar faqat Yevropa kompaniyalariga tegishli deb o'ylash — aslida global mijozlar bilan ishlasangiz, sizga ham tegishli.",
  },
  {
    en: 'Post-mortem',
    uz: 'Hodisa tahlili',
    def: "Hodisadan keyin nima sodir bo'lganini va qanday yaxshilash mumkinligini tahlil qilish yig'ilishi.",
    example: "Post-mortem da aniqlandiki, MFA 6 oy oldin rejalashtirilgan, lekin hech kim joriy etmagan.",
    mistake: "Post-mortem da ayblashga e'tibor berish — maqsad odamlarni jazolash emas, jarayonni yaxshilash.",
  },
]

const quizQuestions = [
  {
    q: "Hodisa aniqlangach, birinchi qadam nima bo'lishi kerak?",
    options: [
      "Darhol ommaga xabar berish",
      "Buzilgan akkauntni bloklash va izolyatsiya qilish",
      "Tizimni qayta yuklash (reboot)",
    ],
    correct: 1,
    explanation: "Birinchi qadam — izolyatsiya. Buzilgan akkauntni bloklash va ta'sirlangan tizimlarni ajratish zarur. Tizimni reboot qilish dalillarni yo'q qiladi.",
  },
  {
    q: "Regulyatorga qancha vaqt ichida xabar berish kerak (GDPR)?",
    options: ['24 soat', '72 soat', '7 kun'],
    correct: 1,
    explanation: "GDPR talabiga ko'ra, shaxsiy ma'lumotlar sizishi aniqlangach 72 soat ichida tegishli organga xabar berish shart.",
  },
]

export default function IncidentLeadership() {
  const [answers, setAnswers] = useState<Record<number, number | null>>({})
  const [showResults, setShowResults] = useState<Record<number, boolean>>({})

  const handleAnswer = (qi: number, ai: number) => {
    setAnswers(prev => ({ ...prev, [qi]: ai }))
    setShowResults(prev => ({ ...prev, [qi]: true }))
  }

  const phaseColors = [
    'from-blue-500 to-blue-600',
    'from-red-500 to-red-600',
    'from-amber-500 to-amber-600',
    'from-purple-500 to-purple-600',
    'from-emerald-500 to-emerald-600',
    'from-cyan-500 to-cyan-600',
  ]

  return (
    <div className="space-y-6">
      <PageHeader
        icon={Users}
        iconColor="purple"
        title="Rahbariyat va jarayon"
        subtitle="Hodisa boshqaruvi (Incident Management) + huquqiy javobgarlik"
      />

      {/* 1 jumlada */}
      <GlassCard variant="accent">
        <div className="flex items-start gap-3">
          <Lightbulb size={20} className="text-accent shrink-0 mt-0.5" />
          <div>
            <h2 className="text-sm font-semibold text-text-secondary uppercase tracking-wider mb-1">1 jumlada</h2>
            <p className="text-text-primary leading-relaxed">
              Hodisa boshqaruvi 6 bosqichdan iborat: aniqlash, izolyatsiya, tekshiruv, xabardor qilish,
              tiklash va saboq chiqarish — har birida ma'lum jamoa va rahbariyat javobgar.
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
                Xavfsizlik hodisasi faqat texnik muammo emas — bu boshqaruv, huquq va kommunikatsiya masalasi ham.
                Hodisa sodir bo'lgach, kim nimaga javobgar — oldindan aniqlangan bo'lishi kerak.
              </p>
              <p>
                Hodisa boshqaruvining maqsadi: zararni kamaytirish, dalillarni saqlash, qonuniy talablarni bajarish,
                va kelgusida shu xato takrorlanmasligini ta'minlash.
              </p>
              <p>
                Ko'p davlatlarda qonuniy talab bor: ma'lumotlar sizishi aniqlangach, ma'lum muddatda
                regulyatorga va ta'sirlangan foydalanuvchilarga xabar berish shart. Bu qoidani buzish
                katta jarimalarga olib keladi.
              </p>
            </div>
          </div>
        </div>
      </GlassCard>

      {/* Response phases */}
      <GlassCard>
        <h2 className="text-sm font-semibold text-text-secondary uppercase tracking-wider mb-4">Hodisa boshqaruvi bosqichlari</h2>
        <div className="space-y-4">
          {responsePhases.map((p, i) => (
            <div key={i} className="bg-bg-surface border border-glass-border rounded-xl p-4">
              <div className="flex items-center gap-3 mb-3">
                <div className={`w-8 h-8 bg-gradient-to-br ${phaseColors[i]} rounded-lg flex items-center justify-center shrink-0`}>
                  <span className="text-xs font-bold text-white">{p.phase}</span>
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-text-primary text-sm">{p.title}</h3>
                  <p className="text-xs text-text-muted">{p.who} | {p.duration}</p>
                </div>
              </div>
              <ul className="ml-11 space-y-1">
                {p.actions.map((a, j) => (
                  <li key={j} className="text-sm text-text-secondary flex items-start gap-2">
                    <span className="text-accent mt-1">•</span>
                    {a}
                  </li>
                ))}
              </ul>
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
                <strong>Ssenariy:</strong> Do'koningizga o'g'ri kirdi. Siz qilasiz: 1) Politsiyani chaqirasiz (aniqlash),
                2) Eshiklarni yopasiz (izolyatsiya), 3) Kameralarni ko'rasiz (tekshiruv),
                4) Sug'urta kompaniyasiga xabar berasiz (xabardor qilish), 5) Yangi qulf o'rnatasiz (tiklash),
                6) «Nima uchun bu bo'ldi?» deb o'ylaysiz (saboq chiqarish).
              </p>
              <p>
                Xuddi shu tartib kompyuter hodisalarida ham qo'llanadi — faqat «politsiya» o'rniga
                SOC jamoasi, «kamera» o'rniga loglar tahlili.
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
              Hodisa boshqaruvi — texnik jamoadan tortib rahbariyatgacha hamkorlikni talab qiladi.
              Reja oldindan bo'lishi shart, qonuniy muddatlar (72 soat) buzilmasligi kerak, va eng
              muhimi — har bir hodisadan saboq chiqarilishi kerak.
            </p>
          </div>
        </div>
      </GlassCard>
    </div>
  )
}
