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
  blue: '0 0 30px rgba(99,102,241,0.25), 0 8px 32px rgba(0,0,0,0.15)',
  red: '0 0 30px rgba(248,113,113,0.25), 0 8px 32px rgba(0,0,0,0.15)',
  amber: '0 0 30px rgba(251,191,36,0.25), 0 8px 32px rgba(0,0,0,0.15)',
  purple: '0 0 30px rgba(192,132,252,0.25), 0 8px 32px rgba(0,0,0,0.15)',
  green: '0 0 30px rgba(52,211,153,0.25), 0 8px 32px rgba(0,0,0,0.15)',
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
            className="group glass-card rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1.5 relative overflow-hidden"
            onMouseEnter={e => (e.currentTarget.style.boxShadow = glowColors[sim.color])}
            onMouseLeave={e => (e.currentTarget.style.boxShadow = '')}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-glass-highlight to-transparent rounded-2xl pointer-events-none" />
            <div className="relative z-10">
              <IconBadge icon={sim.icon} size="md" color={sim.color} />
              <h3 className="font-semibold text-lg text-text-primary mt-3 group-hover:text-accent transition-colors duration-200">{sim.title}</h3>
              <p className="text-sm text-text-secondary mt-1">{sim.description}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
