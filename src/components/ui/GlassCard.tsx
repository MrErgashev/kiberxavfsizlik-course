import type { ReactNode, ElementType } from 'react'

interface GlassCardProps {
  children: ReactNode
  className?: string
  variant?: 'default' | 'accent' | 'success' | 'warning' | 'danger' | 'info' | 'purple'
  hover?: boolean
  as?: ElementType
}

const variantStyles: Record<string, { border: string; glow: string }> = {
  default: {
    border: '',
    glow: '',
  },
  accent: {
    border: 'border-l-2 border-l-accent',
    glow: 'shadow-[0_0_20px_var(--accent-glow)]',
  },
  success: {
    border: 'border-l-2 border-l-success',
    glow: 'shadow-[0_0_20px_var(--success-muted)]',
  },
  warning: {
    border: 'border-l-2 border-l-warning',
    glow: 'shadow-[0_0_20px_var(--warning-muted)]',
  },
  danger: {
    border: 'border-l-2 border-l-danger',
    glow: 'shadow-[0_0_20px_var(--danger-muted)]',
  },
  info: {
    border: 'border-l-2 border-l-info',
    glow: 'shadow-[0_0_20px_var(--info-muted)]',
  },
  purple: {
    border: 'border-l-2 border-l-purple',
    glow: 'shadow-[0_0_20px_var(--purple-muted)]',
  },
}

export default function GlassCard({
  children,
  className = '',
  variant = 'default',
  hover = false,
  as: Component = 'div',
}: GlassCardProps) {
  const v = variantStyles[variant]

  return (
    <Component
      className={`
        glass-card rounded-2xl p-5 relative overflow-hidden
        ${v.border}
        ${variant !== 'default' ? v.glow : ''}
        ${hover ? 'transition-all duration-300 hover:-translate-y-1 glass-card-hover cursor-pointer' : 'transition-all duration-300'}
        ${className}
      `.trim()}
    >
      {/* Inner highlight gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-glass-highlight to-transparent rounded-2xl pointer-events-none" />
      <div className="relative z-10">{children}</div>
    </Component>
  )
}
