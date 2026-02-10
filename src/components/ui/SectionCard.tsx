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
    <div className={`glass-card rounded-2xl p-5 relative overflow-hidden ${className}`}>
      <div className="absolute inset-0 bg-gradient-to-br from-glass-highlight to-transparent rounded-2xl pointer-events-none" />
      <div className="relative z-10">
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
    </div>
  )
}
