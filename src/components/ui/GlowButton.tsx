import type { ReactNode } from 'react'

interface GlowButtonProps {
  children: ReactNode
  variant?: 'primary' | 'danger' | 'ghost'
  onClick?: () => void
  disabled?: boolean
  className?: string
  type?: 'button' | 'submit'
}

const variants = {
  primary:
    'bg-gradient-to-r from-accent to-accent-hover text-white hover:shadow-[0_0_24px_var(--accent-glow)] active:scale-[0.98] disabled:opacity-50 disabled:hover:shadow-none',
  danger:
    'bg-gradient-to-r from-danger to-red-600 text-white hover:shadow-[0_0_24px_var(--danger-muted)] active:scale-[0.98] disabled:opacity-50',
  ghost:
    'glass border border-glass-border text-text-secondary hover:text-text-primary hover:border-glass-border-hover hover:bg-glass-bg-strong disabled:opacity-50',
}

export default function GlowButton({
  children,
  variant = 'primary',
  onClick,
  disabled,
  className = '',
  type = 'button',
}: GlowButtonProps) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`
        px-5 py-2.5 text-sm font-semibold rounded-xl
        transition-all duration-300 ease-out
        relative overflow-hidden
        ${variants[variant]}
        ${className}
      `.trim()}
    >
      {variant === 'primary' && (
        <div className="absolute inset-0 bg-gradient-to-b from-white/10 to-transparent rounded-xl pointer-events-none" />
      )}
      <span className="relative z-10">{children}</span>
    </button>
  )
}
