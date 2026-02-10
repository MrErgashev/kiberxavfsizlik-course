import Fuse from 'fuse.js'
import lessonsData from '../data/lessons.json'
import glossaryData from '../data/glossary.json'

export interface SearchItem {
  type: 'lesson' | 'glossary' | 'incident'
  id: string
  title: string
  content: string
}

const incidentPages: SearchItem[] = [
  {
    type: 'incident',
    id: '/incident-uz/overview',
    title: "Voqea qisqacha — Ma'lumotlar sizishi",
    content: "15 million foydalanuvchi ma'lumoti sizishi data breach PII shaxsiy ma'lumotlar incident response hodisaga javob berish zaif parol credential stuffing",
  },
  {
    type: 'incident',
    id: '/incident-uz/timeline',
    title: "Xronologiya — Hodisa vaqt jadvali",
    content: "credential stuffing SIEM xavfsizlik monitoringi SOC aniqlash oralig'i detection gap 48 soat hujum bosqichlari vaqt chizig'i",
  },
  {
    type: 'incident',
    id: '/incident-uz/how-it-happens',
    title: "Qanday yuz berishi mumkin — Sabab yo'nalishlari",
    content: "reconnaissance razvedka privilege escalation huquqlarni oshirish data exfiltration ma'lumotlarni olib chiqish defense in depth chuqur himoya least privilege eng kam huquq",
  },
  {
    type: 'incident',
    id: '/incident-uz/leadership',
    title: "Rahbariyat va jarayon — Hodisa boshqaruvi",
    content: "incident response plan IRP forensics raqamli kriminalistika GDPR ma'lumotlarni himoya qilish qonuni post-mortem hodisa tahlili regulyator containment izolyatsiya",
  },
  {
    type: 'incident',
    id: '/incident-uz/sim-logs',
    title: "Simulyatsiya 1: Loglar va kech aniqlash",
    content: "sun'iy loglar alert ogohlantirish MFA tezlik cheklovi rate limiting RBAC audit loglari SIEM monitoring credential stuffing admin panel eksport",
  },
  {
    type: 'incident',
    id: '/incident-uz/sim-export',
    title: "Simulyatsiya 2: Eksport va himoya choralari",
    content: "admin panel eksport MFA tezlik cheklovi rate limiting RBAC 2-bosqichli ruxsat audit loglari alert xavf darajasi aniqlash vaqti himoya choralari",
  },
  {
    type: 'incident',
    id: '/incident-uz/quiz',
    title: "Yakuniy test — Ma'lumotlar sizishi",
    content: "test viktorina savol javob data breach MFA SIEM RBAC credential stuffing PII GDPR incident response hodisa boshqaruvi himoya choralari",
  },
]

const searchItems: SearchItem[] = [
  ...lessonsData.map(l => ({
    type: 'lesson' as const,
    id: l.id,
    title: l.title,
    content: `${l.oneSentence} ${l.simpleExplanation} ${l.oneMinuteSummary}`,
  })),
  ...glossaryData.map(g => ({
    type: 'glossary' as const,
    id: g.id,
    title: g.term,
    content: `${g.uzbekDefinition} ${g.analogy}`,
  })),
  ...incidentPages,
]

export const fuse = new Fuse(searchItems, {
  keys: ['title', 'content'],
  threshold: 0.4,
  includeMatches: true,
})
