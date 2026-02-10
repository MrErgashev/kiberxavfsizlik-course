import { readFileSync, writeFileSync } from 'fs'

interface RawSlide {
  slideNumber: number
  title: string
  bullets: string[]
  notes: string
}

interface Term {
  id: string
  english: string
  uzbek: string
  definition: string
  lifeExample: string
  commonMistake: string
}

interface QuizOption {
  id: string
  text: string
  isCorrect: boolean
}

interface QuizQuestion {
  id: string
  question: string
  options: QuizOption[]
  explanation: string
}

interface Lesson {
  id: string
  slideNumber: number
  sectionId: string
  title: string
  oneSentence: string
  simpleExplanation: string
  terms: Term[]
  realLifeScenario: string
  quiz: QuizQuestion[]
  oneMinuteSummary: string
  simulationId?: string
}

interface Section {
  id: string
  title: string
  lessonIds: string[]
}

interface GlossaryEntry {
  id: string
  term: string
  uzbekDefinition: string
  analogy: string
  whenUsed: string
  pitfalls: string
  relatedLessonIds: string[]
}

// Common English cybersecurity terms to detect
const knownTerms: Record<string, { uzbek: string; definition: string }> = {
  'cybersecurity': { uzbek: 'Kiberxavfsizlik', definition: 'Kompyuter tizimlari va ma\'lumotlarni himoya qilish.' },
  'phishing': { uzbek: 'Fishing (firibgarlik)', definition: 'Soxta xabarlar orqali ma\'lumot o\'g\'irlash.' },
  'malware': { uzbek: 'Zararli dastur', definition: 'Kompyuterga zarar yetkazuvchi dasturiy ta\'minot.' },
  'firewall': { uzbek: 'Xavfsizlik devori', definition: 'Tarmoq trafikini filtrlash tizimi.' },
  'encryption': { uzbek: 'Shifrlash', definition: 'Ma\'lumotlarni o\'qib bo\'lmaydigan shaklga o\'tkazish.' },
  'authentication': { uzbek: 'Autentifikatsiya', definition: 'Foydalanuvchi shaxsini tasdiqlash jarayoni.' },
  'authorization': { uzbek: 'Avtorizatsiya', definition: 'Foydalanuvchiga ruxsat berish jarayoni.' },
  'vulnerability': { uzbek: 'Zaiflik', definition: 'Tizimdagi xavfsizlik kamchiligi.' },
  'threat': { uzbek: 'Tahdid', definition: 'Potensial xavf yoki zarar manbayi.' },
  'risk': { uzbek: 'Xavf (risk)', definition: 'Tahdidning sodir bo\'lish ehtimoli va ta\'siri.' },
  'ransomware': { uzbek: 'Fidye dasturi', definition: 'Ma\'lumotlarni shifrllab, pul talab qiluvchi virus.' },
  'ddos': { uzbek: 'DDoS hujumi', definition: 'Tizimni ortiqcha so\'rovlar bilan to\'xtatish hujumi.' },
  'mfa': { uzbek: 'Ko\'p omilli tasdiqlash', definition: 'Ikki yoki undan ortiq usul bilan kirishni tasdiqlash.' },
  'social engineering': { uzbek: 'Ijtimoiy muhandislik', definition: 'Odamlarni aldab ma\'lumot olish texnikasi.' },
  'patch': { uzbek: 'Yangilanish (yamoq)', definition: 'Dasturiy ta\'minotdagi xatoni tuzatish.' },
  'vpn': { uzbek: 'VPN (Virtual shaxsiy tarmoq)', definition: 'Internet ulanishni shifrlash texnologiyasi.' },
  'ids': { uzbek: 'Hujumni aniqlash tizimi', definition: 'Tarmoqdagi shubhali faoliyatni aniqlash.' },
  'ips': { uzbek: 'Hujumni oldini olish tizimi', definition: 'Aniqlangan hujumlarni avtomatik bloklash.' },
  'siem': { uzbek: 'SIEM', definition: 'Xavfsizlik hodisalarini markazlashtirilgan monitoring.' },
  'waf': { uzbek: 'Web Application Firewall', definition: 'Veb ilovalarni hujumlardan himoyalash devori.' },
  'rbac': { uzbek: 'Rolga asoslangan kirish nazorati', definition: 'Foydalanuvchilarga rol bo\'yicha ruxsat berish.' },
  'cia triad': { uzbek: 'CIA uchburchagi', definition: 'Maxfiylik, butunlik, mavjudlik - xavfsizlikning 3 asosi.' },
  'zero trust': { uzbek: 'Nol ishonch', definition: 'Hech kimga va hech narsaga ishonmaslik xavfsizlik modeli.' },
  'incident response': { uzbek: 'Hodisaga javob berish', definition: 'Xavfsizlik hodisasiga tizimli javob berish jarayoni.' },
  'penetration testing': { uzbek: 'Penetratsion test', definition: 'Tizimni ruxsat bilan sinab ko\'rish (xavfsizlik auditi).' },
  'access control': { uzbek: 'Kirish nazorati', definition: 'Kim nimaga kira olishini boshqarish.' },
  'audit log': { uzbek: 'Audit jurnali', definition: 'Barcha harakatlarning qayd etilgan yozuvi.' },
}

function detectTerms(text: string): string[] {
  const lower = text.toLowerCase()
  return Object.keys(knownTerms).filter(term => lower.includes(term))
}

function slugify(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
}

async function main() {
  const inputFile = process.argv[2] || 'scripts/raw-slides.json'
  const rawSlides: RawSlide[] = JSON.parse(readFileSync(inputFile, 'utf-8'))

  console.log(`Processing ${rawSlides.length} slides...`)

  // Group slides into sections (every 5-6 slides = 1 section)
  const sectionSize = Math.ceil(rawSlides.length / 6)
  const sections: Section[] = []
  const lessons: Lesson[] = []
  const allTerms: Map<string, GlossaryEntry> = new Map()

  for (let i = 0; i < rawSlides.length; i++) {
    const slide = rawSlides[i]
    const sectionIndex = Math.floor(i / sectionSize)
    const lessonId = `lesson-${String(slide.slideNumber).padStart(2, '0')}`

    // Ensure section exists
    if (!sections[sectionIndex]) {
      sections[sectionIndex] = {
        id: `section-${sectionIndex + 1}`,
        title: `Bo'lim ${sectionIndex + 1}`,
        lessonIds: [],
      }
    }
    sections[sectionIndex].lessonIds.push(lessonId)

    // Detect English terms in slide content
    const fullText = `${slide.title} ${slide.bullets.join(' ')} ${slide.notes}`
    const detectedTermKeys = detectTerms(fullText)
    const terms: Term[] = detectedTermKeys.map(key => {
      const info = knownTerms[key]
      return {
        id: `term-${slugify(key)}`,
        english: key.charAt(0).toUpperCase() + key.slice(1),
        uzbek: info.uzbek,
        definition: info.definition,
        lifeExample: `Bu tushuncha amalda: ${slide.title} mavzusida ishlatiladi.`,
        commonMistake: `"${key}" atamasini noto'g'ri tushunish keng tarqalgan xato.`,
      }
    })

    // Add to glossary
    for (const term of terms) {
      const existing = allTerms.get(term.id)
      if (existing) {
        if (!existing.relatedLessonIds.includes(lessonId)) {
          existing.relatedLessonIds.push(lessonId)
        }
      } else {
        const info = knownTerms[term.english.toLowerCase()]
        allTerms.set(term.id, {
          id: `glossary-${slugify(term.english)}`,
          term: term.english,
          uzbekDefinition: info?.definition || term.definition,
          analogy: `${term.uzbek} tushunchasi kundalik hayotda ham uchraydi.`,
          whenUsed: `Kiberxavfsizlik sohasida, ayniqsa ${slide.title} mavzusida ishlatiladi.`,
          pitfalls: term.commonMistake,
          relatedLessonIds: [lessonId],
        })
      }
    }

    const lesson: Lesson = {
      id: lessonId,
      slideNumber: slide.slideNumber,
      sectionId: sections[sectionIndex].id,
      title: slide.title || `Dars ${slide.slideNumber}`,
      oneSentence: slide.bullets[0] || `${slide.title} haqida asosiy tushuncha.`,
      simpleExplanation: slide.bullets.join('\n\n') || `Bu darsda ${slide.title} mavzusi o'rganiladi.`,
      terms,
      realLifeScenario: `Tasavvur qiling: siz ${slide.title.toLowerCase()} bilan bog'liq vaziyatga duch keldingiz. Bu darsda o'rganilgan bilimlar sizga yordam beradi.`,
      quiz: [
        {
          id: `q${slide.slideNumber}-1`,
          question: `"${slide.title}" mavzusining asosiy g'oyasi nima?`,
          options: [
            { id: `q${slide.slideNumber}-1-a`, text: slide.bullets[0] || 'Birinchi variant', isCorrect: true },
            { id: `q${slide.slideNumber}-1-b`, text: 'Bu mavzu kiberxavfsizlikka aloqasi yo\'q', isCorrect: false },
            { id: `q${slide.slideNumber}-1-c`, text: 'Bu faqat katta kompaniyalar uchun muhim', isCorrect: false },
          ],
          explanation: `To'g'ri javob: ${slide.bullets[0] || slide.title}. Bu mavzu barcha foydalanuvchilar uchun muhim.`,
        },
      ],
      oneMinuteSummary: `Xulosa: ${slide.title}. ${slide.bullets.slice(0, 2).join('. ') || 'Bu mavzuni yaxshi tushunish kiberxavfsizlik uchun muhim.'}`,
    }

    lessons.push(lesson)
  }

  // Update section titles based on first lesson in each section
  for (const section of sections) {
    if (section.lessonIds.length > 0) {
      const firstLesson = lessons.find(l => l.id === section.lessonIds[0])
      if (firstLesson) {
        section.title = `${section.title}: ${firstLesson.title.split(' ').slice(0, 3).join(' ')}...`
      }
    }
  }

  // Write output files
  writeFileSync('src/data/lessons.json', JSON.stringify(lessons, null, 2), 'utf-8')
  console.log(`Written ${lessons.length} lessons to src/data/lessons.json`)

  const glossary = Array.from(allTerms.values()).sort((a, b) => a.term.localeCompare(b.term))
  writeFileSync('src/data/glossary.json', JSON.stringify(glossary, null, 2), 'utf-8')
  console.log(`Written ${glossary.length} glossary entries to src/data/glossary.json`)

  writeFileSync('src/data/sections.json', JSON.stringify(sections, null, 2), 'utf-8')
  console.log(`Written ${sections.length} sections to src/data/sections.json`)
}

main().catch(err => {
  console.error('Error:', err)
  process.exit(1)
})
