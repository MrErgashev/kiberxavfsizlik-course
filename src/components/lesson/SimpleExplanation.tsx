import { BookOpen } from 'lucide-react'
import SectionCard from '../ui/SectionCard'

export default function SimpleExplanation({ text }: { text: string }) {
  return (
    <SectionCard icon={BookOpen} label="Oddiy tushuntirish" accentColor="cyan">
      <p className="text-text-secondary leading-relaxed">{text}</p>
    </SectionCard>
  )
}
