import { Lightbulb } from 'lucide-react'
import SectionCard from '../ui/SectionCard'

export default function OneSentenceSummary({ text }: { text: string }) {
  return (
    <SectionCard icon={Lightbulb} label="1 jumlada" accentColor="blue">
      <p className="text-text-primary font-medium leading-relaxed">{text}</p>
    </SectionCard>
  )
}
