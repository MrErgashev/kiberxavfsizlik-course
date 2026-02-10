import type { ReactNode, ElementType } from 'react'

interface GlassCardProps {
  children: ReactNode
  className?: string
  variant?: 'default' | 'accent' | 'success' | 'warning' | 'danger' | 'info' | 'purple'
  hover?: boolean
  as?: ElementType
}

const variantBorders: Record<string, string> = {
  default: '',
  accent: 'border-l-2 border-l-accent',
  success: 'border-l-2 border-l-success',
  warning: 'border-l-2 border-l-warning',
  danger: 'border-l-2 border-l-danger',
  info: 'border-l-2 border-l-info',
  purple: 'border-l-2 border-l-purple',
}

export default function GlassCard({
  children,
  className = '',
  variant = 'default',
  hover = false,
  as: Component = 'div',
}: GlassCardProps) {
  return (
    <Component
      className={`
        bg-glass-bg border border-glass-border rounded-2xl p-5
        shadow-[0_8px_32px_rgba(0,0,0,0.08)]
        ${variantBorders[variant]}
        ${hover ? 'transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_40px_rgba(0,0,0,0.14)] hover:border-glass-border-hover' : ''}
        ${className}
      `.trim()}
    >
      {children}
    </Component>
  )
}
