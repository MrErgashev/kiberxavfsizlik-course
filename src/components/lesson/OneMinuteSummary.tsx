import { Clock } from 'lucide-react'
import SectionCard from '../ui/SectionCard'

export default function OneMinuteSummary({ text }: { text: string }) {
  return (
    <SectionCard icon={Clock} label="1 daqiqa xulosa" accentColor="green">
      <p className="text-text-secondary leading-relaxed">{text}</p>
    </SectionCard>
  )
}
