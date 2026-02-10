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

const colorMap: Record<string, { gradient: string; shadow: string; ring: string }> = {
  blue: {
    gradient: 'from-indigo-500 to-blue-600',
    shadow: '0 4px 16px rgba(99,102,241,0.4)',
    ring: 'ring-indigo-500/20',
  },
  green: {
    gradient: 'from-emerald-400 to-teal-600',
    shadow: '0 4px 16px rgba(52,211,153,0.4)',
    ring: 'ring-emerald-400/20',
  },
  amber: {
    gradient: 'from-amber-400 to-orange-600',
    shadow: '0 4px 16px rgba(251,191,36,0.4)',
    ring: 'ring-amber-400/20',
  },
  red: {
    gradient: 'from-rose-400 to-red-600',
    shadow: '0 4px 16px rgba(248,113,113,0.4)',
    ring: 'ring-rose-400/20',
  },
  purple: {
    gradient: 'from-purple-400 to-violet-600',
    shadow: '0 4px 16px rgba(192,132,252,0.4)',
    ring: 'ring-purple-400/20',
  },
  cyan: {
    gradient: 'from-cyan-400 to-teal-600',
    shadow: '0 4px 16px rgba(34,211,238,0.4)',
    ring: 'ring-cyan-400/20',
  },
}

export default function IconBadge({ icon: Icon, size = 'md', color = 'blue' }: IconBadgeProps) {
  const s = sizeMap[size]
  const c = colorMap[color]

  return (
    <div
      className={`${s.container} bg-gradient-to-br ${c.gradient} rounded-xl flex items-center justify-center relative overflow-hidden shrink-0 ring-4 ${c.ring}`}
      style={{ boxShadow: c.shadow }}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-white/25 to-transparent rounded-xl" />
      <Icon size={s.icon} className="text-white relative z-10 drop-shadow-sm" />
    </div>
  )
}
