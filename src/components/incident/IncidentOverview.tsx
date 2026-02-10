import { FileWarning, Lightbulb, BookOpen, Tag, Theater, HelpCircle, Clock } from 'lucide-react'
import GlassCard from '../ui/GlassCard'
import PageHeader from '../ui/PageHeader'
import { useState } from 'react'

const terms = [
  {
    en: 'Data Breach',
    uz: "Ma'lumotlar sizishi",
    def: "Ruxsatsiz shaxsning maxfiy ma'lumotlarga kirib, ularni nusxalashi yoki tarqatishi.",
    example: "Xodim parolini o'g'irlab, 15 million foydalanuvchi ma'lumotini yuklab olish.",
    mistake: "Ko'p odamlar faqat tashqi hujumchilarni o'ylaydi, lekin ichki xodimlar ham sabab bo'lishi mumkin.",
  },
  {
    en: 'PII (Personally Identifiable Information)',
    uz: "Shaxsiy identifikatsiya ma'lumotlari",
    def: "Biror shaxsni aniqlab beruvchi ma'lumotlar: ism, telefon, JSHSHIR, manzil.",
    example: "Ism + telefon raqami + tug'ilgan sana = PII.",
    mistake: "Faqat pasport raqamini PII deb o'ylash — aslida ism va telefon ham PII hisoblanadi.",
  },
  {
    en: 'Incident Response',
    uz: 'Hodisaga javob berish',
    def: "Xavfsizlik buzilishi sodir bo'lganda qilinadigan tizimli harakatlar rejasi.",
    example: "Hujum aniqlangach, jamoani yig'ib, tizimni izolyatsiya qilish, tahlil boshlash.",
    mistake: "Rejasiz harakat qilish — hujjatlamasdan tizimni o'chirib yuborish dalillarni yo'q qiladi.",
  },
]

const quizQuestions = [
  {
    q: "Ma'lumotlar sizishi (Data breach) nima?",
    options: [
      "Faqat xakerlar amalga oshiradigan hujum",
      "Ruxsatsiz shaxsning maxfiy ma'lumotlarga kirishi va ularni olishi",
      "Internet aloqasi uzilishi",
    ],
    correct: 1,
    explanation: "Data breach — bu ruxsatsiz shaxsning maxfiy ma'lumotlarga kirishi. Bu xaker ham, ichki xodim ham bo'lishi mumkin.",
  },
  {
    q: '15 million yozuv sizgan hodisada eng birinchi qanday zarar yuzaga keladi?',
    options: [
      "Serverlar sekinlashadi",
      "Foydalanuvchilar shaxsiy ma'lumotlari oshkor bo'ladi",
      "Dastur kodi buziladi",
    ],
    correct: 1,
    explanation: "Eng birinchi zarar — foydalanuvchilarning shaxsiy ma'lumotlari (PII) oshkor bo'lishi va ulardan noqonuniy foydalanish imkoniyati.",
  },
]

export default function IncidentOverview() {
  const [answers, setAnswers] = useState<Record<number, number | null>>({})
  const [showResults, setShowResults] = useState<Record<number, boolean>>({})

  const handleAnswer = (qi: number, ai: number) => {
    setAnswers(prev => ({ ...prev, [qi]: ai }))
    setShowResults(prev => ({ ...prev, [qi]: true }))
  }

  return (
    <div className="space-y-6">
      <PageHeader
        icon={FileWarning}
        iconColor="red"
        title="Voqea qisqacha"
        subtitle="Real voqea: Ma'lumotlar sizishi (15 mln)"
      />

      {/* 1 jumlada */}
      <GlassCard variant="accent">
        <div className="flex items-start gap-3">
          <Lightbulb size={20} className="text-accent shrink-0 mt-0.5" />
          <div>
            <h2 className="text-sm font-semibold text-text-secondary uppercase tracking-wider mb-1">1 jumlada</h2>
            <p className="text-text-primary leading-relaxed">
              Yirik kompaniya xodimining kuchsiz paroli orqali tizimga ruxsatsiz kirildi va 15 million
              foydalanuvchining shaxsiy ma'lumotlari (ism, telefon, manzil) o'g'irlandi.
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
                Tasavvur qiling: kompaniyada millionlab odamlarning ismi, telefon raqami va manzili saqlanadi.
                Bir kuni hujumchi aynan bitta xodimning zaif parolini topib, tizimga kirdi.
              </p>
              <p>
                Kirganidan keyin u admin (boshqaruvchi) huquqlarini qo'lga kiritdi. Bu orqali
                foydalanuvchilar jadvalini to'liq ko'rish va yuklab olish imkoniga ega bo'ldi.
              </p>
              <p>
                Hujumchi 15 million qator ma'lumotni eksport qildi — lekin tizim buni oddiy
                operatsiya deb qabul qildi, chunki hech qanday ogohlantirish (alert) sozlanmagan edi.
              </p>
              <p>
                Hodisa faqat 48 soatdan keyin aniqlandi, chunki monitoring (kuzatuv) tizimlari real-time
                emas, balki kunlik hisobotlar asosida ishlagan.
              </p>
              <p>
                Natijada kompaniya katta jarima to'ladi, obro'si tushdi va foydalanuvchilar ishonchini yo'qotdi.
                Eng achinarli joyi — oddiy himoya choralari (MFA, tezlik cheklovi) bu hodisaning oldini olishi mumkin edi.
              </p>
            </div>
          </div>
        </div>
      </GlassCard>

      {/* Terminlar */}
      <GlassCard variant="info">
        <div className="flex items-start gap-3">
          <Tag size={20} className="text-info shrink-0 mt-0.5" />
          <div className="w-full">
            <h2 className="text-sm font-semibold text-text-secondary uppercase tracking-wider mb-3">Terminlar</h2>
            <div className="space-y-3">
              {terms.map((t, i) => (
                <div key={i} className="glass rounded-xl p-4">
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
                <strong>Ssenariy:</strong> Aziz aka onlayn do'konda ishlaydi. U oddiy parol — <code className="text-danger font-mono text-sm px-1.5 py-0.5 rounded-md bg-danger/10">admin123</code> ishlatadi.
                Bir kuni noma'lum shaxs uning parolini credential stuffing (oldingi sizishlardan olingan parollarni sinash) orqali topdi.
              </p>
              <p>
                Hujumchi kirdi, barcha mijozlarning telefon raqamlari va manzillarini eksport qildi.
                Aziz aka ertasi kuni ishga kelganida, hech narsa o'zgarmagan deb o'yladi — chunki tizimda alert yo'q edi.
              </p>
              <p>
                Bir hafta o'tgach, mijozlar spam xabarlar va firibgarlik qo'ng'iroqlari haqida shikoyat qila boshlashdi.
                Shundagina Aziz aka tizimni tekshirib, ma'lumotlar sizganini aniqladi.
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
                <div key={qi} className="glass rounded-xl p-4">
                  <p className="font-medium text-text-primary mb-3">{qi + 1}. {qq.q}</p>
                  <div className="space-y-2">
                    {qq.options.map((opt, ai) => {
                      const selected = answers[qi] === ai
                      const revealed = showResults[qi]
                      const isCorrect = ai === qq.correct
                      let btnClass = 'border border-glass-border bg-glass-bg hover:border-accent/40 hover:bg-accent-soft'
                      if (revealed && selected && isCorrect) btnClass = 'border-2 border-success bg-success/10 shadow-[0_0_12px_var(--success-muted)]'
                      else if (revealed && selected && !isCorrect) btnClass = 'border-2 border-danger bg-danger/10 shadow-[0_0_12px_var(--danger-muted)]'
                      else if (revealed && isCorrect) btnClass = 'border border-success/50 bg-success/5'

                      return (
                        <button
                          key={ai}
                          onClick={() => !revealed && handleAnswer(qi, ai)}
                          disabled={!!revealed}
                          className={`w-full text-left px-4 py-2.5 rounded-xl text-sm text-text-primary transition-all duration-200 ${btnClass} disabled:cursor-default`}
                        >
                          {opt}
                        </button>
                      )
                    })}
                  </div>
                  {showResults[qi] && (
                    <div className="mt-3 p-3 glass rounded-lg border-accent/20">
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
              Bitta zaif parol tufayli 15 million kishining ma'lumoti sizdi. Hodisa 48 soatdan keyin aniqlandi,
              chunki real-time monitoring yo'q edi. Oddiy himoya choralari — MFA, tezlik cheklovi va
              avtomatik alert — bu falokatning oldini olishi mumkin edi.
            </p>
          </div>
        </div>
      </GlassCard>
    </div>
  )
}
