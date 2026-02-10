import type { LucideIcon } from 'lucide-react'

interface IconBadgeProps {
  icon: LucideIcon
  size?: 'sm' | 'md' | 'lg'
  color?: 'blue' | 'green' | 'amber' | 'red' | 'purple' | 'cyan'
}

const sizeMap = {
  sm: { container: 'w-8 h-8', icon: 16 },
  md: { container: 'w-10 h-10', icon: 20 },
  lg: { container: 'w-12 h-12', icon: 24 },
}

const colorMap: Record<string, { gradient: string; shadow: string }> = {
  blue: {
    gradient: 'from-blue-500 to-blue-700',
    shadow: '0 4px 14px rgba(59,130,246,0.4)',
  },
  green: {
    gradient: 'from-emerald-500 to-emerald-700',
    shadow: '0 4px 14px rgba(16,185,129,0.4)',
  },
  amber: {
    gradient: 'from-amber-500 to-amber-700',
    shadow: '0 4px 14px rgba(245,158,11,0.4)',
  },
  red: {
    gradient: 'from-red-500 to-red-700',
    shadow: '0 4px 14px rgba(239,68,68,0.4)',
  },
  purple: {
    gradient: 'from-purple-500 to-purple-700',
    shadow: '0 4px 14px rgba(168,85,247,0.4)',
  },
  cyan: {
    gradient: 'from-cyan-500 to-cyan-700',
    shadow: '0 4px 14px rgba(6,182,212,0.4)',
  },
}

export default function IconBadge({ icon: Icon, size = 'md', color = 'blue' }: IconBadgeProps) {
  const s = sizeMap[size]
  const c = colorMap[color]

  return (
    <div
      className={`${s.container} bg-gradient-to-br ${c.gradient} rounded-xl flex items-center justify-center relative overflow-hidden shrink-0`}
      style={{ boxShadow: c.shadow }}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-white/20 to-transparent rounded-xl" />
      <Icon size={s.icon} className="text-white relative z-10" />
    </div>
  )
}
