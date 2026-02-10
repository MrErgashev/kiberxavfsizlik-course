import { Theater } from 'lucide-react'
import SectionCard from '../ui/SectionCard'

export default function RealLifeScenario({ text }: { text: string }) {
  return (
    <SectionCard icon={Theater} label="Hayotiy misol" accentColor="amber">
      <p className="text-text-secondary leading-relaxed italic">{text}</p>
    </SectionCard>
  )
}
