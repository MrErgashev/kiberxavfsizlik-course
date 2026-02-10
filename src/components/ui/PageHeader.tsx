import type { LucideIcon } from 'lucide-react'
import IconBadge from './IconBadge'

interface PageHeaderProps {
  icon: LucideIcon
  iconColor?: 'blue' | 'green' | 'amber' | 'red' | 'purple' | 'cyan'
  title: string
  subtitle?: string
}

export default function PageHeader({ icon, iconColor = 'blue', title, subtitle }: PageHeaderProps) {
  return (
    <div className="flex items-center gap-4 mb-6">
      <IconBadge icon={icon} size="lg" color={iconColor} />
      <div>
        <h1 className="text-2xl font-bold text-text-primary tracking-tight">{title}</h1>
        {subtitle && <p className="text-sm text-text-muted mt-0.5">{subtitle}</p>}
      </div>
    </div>
  )
}
