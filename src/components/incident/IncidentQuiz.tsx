import { useState, useEffect } from 'react'
import { ClipboardCheck, CheckCircle2, XCircle, Trophy, RotateCcw, Shield } from 'lucide-react'
import GlassCard from '../ui/GlassCard'
import PageHeader from '../ui/PageHeader'
import GlowButton from '../ui/GlowButton'

interface QuizQuestion {
  id: number
  question: string
  options: string[]
  correct: number
  explanation: string
}

const questions: QuizQuestion[] = [
  {
    id: 1,
    question: "Ma'lumotlar sizishi (Data Breach) nima?",
    options: [
      "Faqat xakerlar amalga oshiradigan hujum",
      "Ruxsatsiz shaxsning maxfiy ma'lumotlarga kirishi va ularni olishi",
      "Internet tezligi sekinlashuvi",
      "Dastur kodining buzilishi",
    ],
    correct: 1,
    explanation: "Data breach — ruxsatsiz shaxsning maxfiy ma'lumotlarga kirishi. Bu tashqi xaker yoki ichki xodim bo'lishi mumkin.",
  },
  {
    id: 2,
    question: "Bu hodisada hujumchi tizimga qanday usulda kirgan?",
    options: [
      "Zero-day zaiflik (noma'lum xato) orqali",
      "Phishing (fishing) xati orqali",
      "Credential stuffing (sizgan parollarni sinash) orqali",
      "Jismoniy kirish orqali",
    ],
    correct: 2,
    explanation: "Hujumchi boshqa saytlardan sizgan parol:email juftliklarini sinab, bitta xodimning qayta ishlatiladigan parolini topgan.",
  },
  {
    id: 3,
    question: "MFA (Ko'p bosqichli tasdiqlash) bu hodisada qanday yordam bergan bo'lardi?",
    options: [
      "Ma'lumotlarni shifrlagan bo'lardi",
      "Hujumchi parolni topsa ham, ikkinchi tasdiqlashsiz kira olmagan bo'lardi",
      "Serverlarni tezlashtirgan bo'lardi",
      "Loglarni yaxshiroq yozgan bo'lardi",
    ],
    correct: 1,
    explanation: "MFA paroldan tashqari ikkinchi tasdiqlash (SMS, ilova) talab qiladi. Hujumchi parolni bilsa ham, ikkinchi omilsiz kira olmaydi.",
  },
  {
    id: 4,
    question: "Hodisa necha soatdan keyin aniqlangan?",
    options: [
      "2 soat",
      "12 soat",
      "24 soat",
      "48 soat",
    ],
    correct: 3,
    explanation: "Hodisa 48 soatdan keyin SIEM (xavfsizlik monitoringi) orqali aniqlangan. Real-time monitoring bo'lganda daqiqalar ichida aniqlanishi mumkin edi.",
  },
  {
    id: 5,
    question: "PII (Shaxsiy identifikatsiya ma'lumotlari) ga qaysi biri kiradi?",
    options: [
      "Faqat pasport raqami",
      "Faqat bank hisob raqami",
      "Ism, telefon, manzil, email — hammasini o'z ichiga oladi",
      "Faqat tibbiy ma'lumotlar",
    ],
    correct: 2,
    explanation: "PII — shaxsni aniqlab beruvchi barcha ma'lumotlar: ism, telefon, manzil, email, JSHSHIR va boshqalar.",
  },
  {
    id: 6,
    question: "'Eng kam huquq printsipi' (Least Privilege) nimani anglatadi?",
    options: [
      "Hamma xodimga admin huquqi berish",
      "Har bir xodimga faqat ishi uchun zarur minimal huquqlarni berish",
      "Faqat IT bo'limiga huquq berish",
      "Parollarni tez-tez almashtirish",
    ],
    correct: 1,
    explanation: "Har bir foydalanuvchiga faqat o'z vazifasini bajarish uchun zarur bo'lgan minimal huquqlar beriladi. Bu hujumchi kirsa ham zararni kamaytiradi.",
  },
  {
    id: 7,
    question: "Hodisa aniqlangach, birinchi qadam nima bo'lishi kerak?",
    options: [
      "Ommaga darhol xabar berish",
      "Tizimni qayta yuklash (reboot)",
      "Buzilgan akkauntni bloklash va izolyatsiya qilish",
      "Barcha parollarni email orqali yuborish",
    ],
    correct: 2,
    explanation: "Birinchi qadam — izolyatsiya. Buzilgan akkauntni bloklash va ta'sirlangan tizimlarni ajratish. Reboot qilish dalillarni yo'q qiladi.",
  },
  {
    id: 8,
    question: "SIEM (Xavfsizlik monitoringi) ning asosiy vazifasi nima?",
    options: [
      "Viruslarni o'chirish",
      "Loglarni yig'ib, anomaliyalarni avtomatik aniqlash",
      "Parollarni saqlash",
      "Tarmoq tezligini oshirish",
    ],
    correct: 1,
    explanation: "SIEM barcha tizim loglarini yig'adi, tahlil qiladi va anomal (g'ayritabiiy) harakatlarni avtomatik aniqlaydi.",
  },
  {
    id: 9,
    question: "GDPR talabiga ko'ra, ma'lumotlar sizishi aniqlangach, regulyatorga necha soat ichida xabar berish kerak?",
    options: [
      "24 soat",
      "48 soat",
      "72 soat",
      "1 hafta",
    ],
    correct: 2,
    explanation: "GDPR (Ma'lumotlarni himoya qilish qonuni) talabiga ko'ra, 72 soat ichida tegishli regulyatorga xabar berish shart.",
  },
  {
    id: 10,
    question: "Tezlik cheklovi (Rate Limiting) qanday yordam beradi?",
    options: [
      "Internetni tezlashtiradi",
      "Qisqa vaqtda ko'p urinishni avtomatik to'xtatadi",
      "Ma'lumotlarni shifrlaydi",
      "Parollarni kuchli qiladi",
    ],
    correct: 1,
    explanation: "Tezlik cheklovi qisqa vaqtda ko'p login urinishni bloklaydi — bu credential stuffing va brute-force hujumlarini to'xtatadi.",
  },
  {
    id: 11,
    question: "Post-mortem (Hodisa tahlili) ning asosiy maqsadi nima?",
    options: [
      "Aybdorni jazolash",
      "Nima sodir bo'lganini tahlil qilish va kelgusida takrorlanmasligini ta'minlash",
      "Jarimalarni hisoblash",
      "Yangi dastur yozish",
    ],
    correct: 1,
    explanation: "Post-mortem — hodisadan saboq chiqarish. Maqsad ayblash emas, balki jarayonni yaxshilash va xatolarni takrorlamaslik.",
  },
  {
    id: 12,
    question: "Bu hodisada qaysi himoya choralari birgalikda eng samarali bo'lgan bo'lardi?",
    options: [
      "Faqat kuchli parol siyosati",
      "MFA + Tezlik cheklovi + RBAC + Real-time SIEM",
      "Faqat firewall (tarmoq devori)",
      "Faqat antivirus dasturi",
    ],
    correct: 1,
    explanation: "Defense in Depth (Chuqur himoya) — bir necha qatlam himoya. MFA kirishni, tezlik cheklovi urinishlarni, RBAC huquqlarni, SIEM esa monitoringni ta'minlaydi.",
  },
]

const STORAGE_KEY = 'incident-quiz-progress'

const topConclusions = [
  "Bitta zaif parol butun tashkilotni xavf ostiga qo'yishi mumkin.",
  "Himoya choralari bir-birini to'ldirishi kerak — bitta chora yetarli emas.",
  "Monitoring va tez aniqlash zararni keskin kamaytiradi.",
]

const topDefenses = [
  "MFA (Ko'p bosqichli tasdiqlash) — barcha admin akkauntlarda majburiy.",
  "Tezlik cheklovi (Rate Limiting) — credential stuffing va brute-force hujumlariga qarshi.",
  "RBAC (Rol bo'yicha ruxsat) — har kimga faqat kerakli huquqlar.",
  "Real-time SIEM (Xavfsizlik monitoringi) — anomaliyalarni darhol aniqlash.",
  "Audit loglari + Alert — barcha muhim harakatlar qayd qilinadi va xabar beriladi.",
]

export default function IncidentQuiz() {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [showExplanation, setShowExplanation] = useState(false)
  const [score, setScore] = useState(0)
  const [answeredQuestions, setAnsweredQuestions] = useState<Set<number>>(new Set())
  const [finished, setFinished] = useState(false)

  // Load from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved) {
        const data = JSON.parse(saved)
        setScore(data.score || 0)
        setAnsweredQuestions(new Set(data.answered || []))
        if (data.answered?.length === questions.length) {
          setFinished(true)
        } else {
          // Go to first unanswered
          const answered = new Set<number>(data.answered || [])
          const next = questions.findIndex(q => !answered.has(q.id))
          if (next !== -1) setCurrentQuestion(next)
        }
      }
    } catch { /* ignore */ }
  }, [])

  // Save to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        score,
        answered: Array.from(answeredQuestions),
      }))
    } catch { /* ignore */ }
  }, [score, answeredQuestions])

  const handleAnswer = (answerIndex: number) => {
    if (showExplanation) return
    setSelectedAnswer(answerIndex)
    setShowExplanation(true)

    const q = questions[currentQuestion]
    if (answerIndex === q.correct) {
      setScore(prev => prev + 1)
    }
    setAnsweredQuestions(prev => new Set(prev).add(q.id))
  }

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(prev => prev + 1)
      setSelectedAnswer(null)
      setShowExplanation(false)
    } else {
      setFinished(true)
    }
  }

  const resetQuiz = () => {
    setCurrentQuestion(0)
    setSelectedAnswer(null)
    setShowExplanation(false)
    setScore(0)
    setAnsweredQuestions(new Set())
    setFinished(false)
    localStorage.removeItem(STORAGE_KEY)
  }

  const q = questions[currentQuestion]
  const progressPercent = Math.round((answeredQuestions.size / questions.length) * 100)
  const scorePercent = finished ? Math.round((score / questions.length) * 100) : 0

  if (finished) {
    return (
      <div className="space-y-6">
        <PageHeader
          icon={ClipboardCheck}
          iconColor="green"
          title="Yakuniy test — Natija"
          subtitle="Real voqea: Ma'lumotlar sizishi (15 mln)"
        />

        <GlassCard variant={scorePercent >= 80 ? 'success' : scorePercent >= 50 ? 'warning' : 'danger'}>
          <div className="text-center py-4">
            <Trophy size={48} className={`mx-auto mb-3 ${scorePercent >= 80 ? 'text-success' : scorePercent >= 50 ? 'text-warning' : 'text-danger'}`} />
            <h2 className="text-2xl font-bold text-text-primary mb-1">
              {score} / {questions.length}
            </h2>
            <p className="text-text-secondary text-sm">
              {scorePercent >= 80
                ? "Ajoyib natija! Siz hodisaga javob berish asoslarini yaxshi bilasiz."
                : scorePercent >= 50
                  ? "Yaxshi natija! Lekin ba'zi mavzularni qayta ko'rib chiqish foydali."
                  : "Davom eting! Oldingi sahifalarni qayta o'qib, testni qaytadan ishlang."
              }
            </p>
            <div className="mt-4">
              <GlowButton onClick={resetQuiz} variant="ghost">
                <RotateCcw size={14} className="inline mr-1" /> Qaytadan boshlash
              </GlowButton>
            </div>
          </div>
        </GlassCard>

        {/* 3 conclusions */}
        <GlassCard>
          <h3 className="text-sm font-semibold text-text-secondary uppercase tracking-wider mb-3">3 ta asosiy xulosa</h3>
          <div className="space-y-2">
            {topConclusions.map((c, i) => (
              <div key={i} className="flex items-start gap-2">
                <span className="w-6 h-6 bg-accent/20 rounded-lg flex items-center justify-center shrink-0">
                  <span className="text-xs font-bold text-accent">{i + 1}</span>
                </span>
                <p className="text-sm text-text-primary">{c}</p>
              </div>
            ))}
          </div>
        </GlassCard>

        {/* 5 top defenses */}
        <GlassCard variant="success">
          <h3 className="text-sm font-semibold text-text-secondary uppercase tracking-wider mb-3">5 ta eng muhim himoya chorasi</h3>
          <div className="space-y-2">
            {topDefenses.map((d, i) => (
              <div key={i} className="flex items-start gap-2">
                <Shield size={14} className="text-success shrink-0 mt-0.5" />
                <p className="text-sm text-text-primary">{d}</p>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <PageHeader
        icon={ClipboardCheck}
        iconColor="green"
        title="Yakuniy test"
        subtitle="Real voqea: Ma'lumotlar sizishi (15 mln)"
      />

      {/* Progress bar */}
      <GlassCard>
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-text-secondary">
            Savol {currentQuestion + 1} / {questions.length}
          </span>
          <span className="text-sm text-text-muted">{progressPercent}% tugallandi</span>
        </div>
        <div className="w-full h-2 bg-glass-border rounded-full overflow-hidden">
          <div
            className="h-full bg-accent rounded-full transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </GlassCard>

      {/* Question */}
      <GlassCard>
        <h2 className="font-semibold text-text-primary text-lg mb-4">
          {q.id}. {q.question}
        </h2>
        <div className="space-y-2">
          {q.options.map((opt, ai) => {
            let btnClass = 'border border-glass-border bg-bg-surface hover:border-accent/50 cursor-pointer'
            if (showExplanation) {
              if (ai === q.correct) {
                btnClass = 'border-2 border-success bg-success/10'
              } else if (ai === selectedAnswer && ai !== q.correct) {
                btnClass = 'border-2 border-danger bg-danger/10'
              } else {
                btnClass = 'border border-glass-border bg-bg-surface opacity-50'
              }
            } else if (selectedAnswer === ai) {
              btnClass = 'border-2 border-accent bg-accent/10'
            }

            return (
              <button
                key={ai}
                onClick={() => handleAnswer(ai)}
                disabled={showExplanation}
                className={`w-full text-left px-4 py-3 rounded-xl text-sm text-text-primary transition-all flex items-center gap-3 ${btnClass} disabled:cursor-default`}
              >
                <span className="w-6 h-6 rounded-full border border-glass-border flex items-center justify-center shrink-0 text-xs font-mono">
                  {String.fromCharCode(65 + ai)}
                </span>
                <span className="flex-1">{opt}</span>
                {showExplanation && ai === q.correct && <CheckCircle2 size={18} className="text-success shrink-0" />}
                {showExplanation && ai === selectedAnswer && ai !== q.correct && <XCircle size={18} className="text-danger shrink-0" />}
              </button>
            )
          })}
        </div>

        {/* Explanation */}
        {showExplanation && (
          <div className="mt-4 p-4 bg-accent/5 border border-accent/20 rounded-xl">
            <p className="text-sm text-text-secondary">
              <strong className="text-text-primary">Izoh: </strong>
              {q.explanation}
            </p>
          </div>
        )}

        {/* Next button */}
        {showExplanation && (
          <div className="mt-4 flex justify-end">
            <GlowButton onClick={nextQuestion}>
              {currentQuestion < questions.length - 1 ? "Keyingi savol" : "Natijani ko'rish"}
            </GlowButton>
          </div>
        )}
      </GlassCard>

      {/* Score so far */}
      <GlassCard>
        <div className="flex items-center justify-between">
          <span className="text-sm text-text-secondary">Joriy ball:</span>
          <span className="text-lg font-bold text-accent">{score} / {answeredQuestions.size}</span>
        </div>
      </GlassCard>
    </div>
  )
}
