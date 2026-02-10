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
  primary: 'bg-accent text-white hover:bg-accent-hover hover:shadow-[0_0_20px_var(--accent-glow)] disabled:opacity-50',
  danger: 'bg-danger text-white hover:brightness-110 hover:shadow-[0_0_20px_var(--danger-muted)] disabled:opacity-50',
  ghost: 'bg-glass-bg border border-glass-border text-text-secondary hover:text-text-primary hover:border-glass-border-hover disabled:opacity-50',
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
      className={`px-4 py-2 text-sm font-medium rounded-xl transition-all duration-200 ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  )
}
