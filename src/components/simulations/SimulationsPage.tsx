import { Link } from 'react-router-dom'
import { FlaskConical, Timer, KeyRound, Grid3X3, Network, Terminal } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import PageHeader from '../ui/PageHeader'
import IconBadge from '../ui/IconBadge'

interface SimCard {
  id: string
  title: string
  description: string
  icon: LucideIcon
  color: 'blue' | 'red' | 'amber' | 'purple' | 'green'
}

const simulations: SimCard[] = [
  {
    id: 'timeline',
    title: 'Hodisa vaqt chizig\'i',
    description: 'Server loglarini ko\'rib chiqing va hujum qachon aniqlanganligi tushuntiriladi.',
    icon: Timer,
    color: 'blue',
  },
  {
    id: 'login-abuse',
    title: 'Login hujumi simulyatsiyasi',
    description: 'Credential stuffing hujumini ko\'ring va himoya mexanizmlarini sinab ko\'ring.',
    icon: KeyRound,
    color: 'red',
  },
  {
    id: 'risk-matrix',
    title: 'Risk matritsasi',
    description: 'Xavf stsenariylarini to\'g\'ri katakchaga sudrab tashlang (Ehtimollik x Ta\'sir).',
    icon: Grid3X3,
    color: 'amber',
  },
  {
    id: 'architecture',
    title: 'Arxitektura muammosi',
    description: 'Xavfsizlik komponentlarini (Firewall, WAF, MFA) to\'g\'ri joyga qo\'ying.',
    icon: Network,
    color: 'purple',
  },
  {
    id: 'mini-lab',
    title: 'Mini laboratoriya',
    description: '/login va /users/export endpointlarini himoya qiling.',
    icon: Terminal,
    color: 'green',
  },
]

const glowColors: Record<string, string> = {
  blue: '0 0 24px rgba(59,130,246,0.25)',
  red: '0 0 24px rgba(239,68,68,0.25)',
  amber: '0 0 24px rgba(245,158,11,0.25)',
  purple: '0 0 24px rgba(168,85,247,0.25)',
  green: '0 0 24px rgba(16,185,129,0.25)',
}

export default function SimulationsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        icon={FlaskConical}
        iconColor="purple"
        title="Simulyatsiyalar"
        subtitle="Interaktiv mashqlar orqali o'rganing (xavfsiz, sintetik ma'lumotlar)"
      />

      <div className="grid gap-4 sm:grid-cols-2">
        {simulations.map(sim => (
          <Link
            key={sim.id}
            to={`/simulations/${sim.id}`}
            className="group bg-glass-bg border border-glass-border rounded-2xl p-5 transition-all duration-200 hover:border-glass-border-hover hover:-translate-y-1"
            style={{ boxShadow: 'none' }}
            onMouseEnter={e => (e.currentTarget.style.boxShadow = glowColors[sim.color])}
            onMouseLeave={e => (e.currentTarget.style.boxShadow = 'none')}
          >
            <IconBadge icon={sim.icon} size="md" color={sim.color} />
            <h3 className="font-semibold text-lg text-text-primary mt-3">{sim.title}</h3>
            <p className="text-sm text-text-secondary mt-1">{sim.description}</p>
          </Link>
        ))}
      </div>
    </div>
  )
}
