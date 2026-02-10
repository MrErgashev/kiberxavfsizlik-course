import type { ReactNode } from 'react'
import type { LucideIcon } from 'lucide-react'
import IconBadge from './IconBadge'

interface SectionCardProps {
  icon: LucideIcon
  label: string
  accentColor: 'blue' | 'green' | 'amber' | 'red' | 'purple' | 'cyan'
  children: ReactNode
  className?: string
  rightAction?: ReactNode
}

export default function SectionCard({
  icon,
  label,
  accentColor,
  children,
  className = '',
  rightAction,
}: SectionCardProps) {
  return (
    <div className={`bg-glass-bg border border-glass-border rounded-2xl p-5 shadow-[0_8px_32px_rgba(0,0,0,0.08)] ${className}`}>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <IconBadge icon={icon} size="sm" color={accentColor} />
          <h3 className="text-sm font-semibold text-text-secondary uppercase tracking-wider">
            {label}
          </h3>
        </div>
        {rightAction}
      </div>
      {children}
    </div>
  )
}
