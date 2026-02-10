import { Link } from 'react-router-dom'
import { FlaskConical, Timer, KeyRound, Grid3X3, Network, Terminal } from 'lucide-react'

const simulations = [
  {
    id: 'timeline',
    title: 'Hodisa vaqt chizig\'i',
    description: 'Server loglarini ko\'rib chiqing va hujum qachon aniqlanganligi tushuntiriladi.',
    icon: Timer,
    color: 'bg-blue-50 border-blue-200 text-blue-700',
  },
  {
    id: 'login-abuse',
    title: 'Login hujumi simulyatsiyasi',
    description: 'Credential stuffing hujumini ko\'ring va himoya mexanizmlarini sinab ko\'ring.',
    icon: KeyRound,
    color: 'bg-red-50 border-red-200 text-red-700',
  },
  {
    id: 'risk-matrix',
    title: 'Risk matritsasi',
    description: 'Xavf stsenariylarini to\'g\'ri katakchaga sudrab tashlang (Ehtimollik x Ta\'sir).',
    icon: Grid3X3,
    color: 'bg-amber-50 border-amber-200 text-amber-700',
  },
  {
    id: 'architecture',
    title: 'Arxitektura muammosi',
    description: 'Xavfsizlik komponentlarini (Firewall, WAF, MFA) to\'g\'ri joyga qo\'ying.',
    icon: Network,
    color: 'bg-purple-50 border-purple-200 text-purple-700',
  },
  {
    id: 'mini-lab',
    title: 'Mini laboratoriya',
    description: '/login va /users/export endpointlarini himoya qiling.',
    icon: Terminal,
    color: 'bg-green-50 border-green-200 text-green-700',
  },
]

export default function SimulationsPage() {
  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-2 mb-1">
          <FlaskConical size={24} className="text-primary" />
          <h1 className="text-2xl font-bold text-slate-900">Simulyatsiyalar</h1>
        </div>
        <p className="text-sm text-slate-500">Interaktiv mashqlar orqali o'rganing (xavfsiz, sintetik ma'lumotlar)</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {simulations.map(sim => {
          const Icon = sim.icon
          return (
            <Link
              key={sim.id}
              to={`/simulations/${sim.id}`}
              className={`border rounded-xl p-5 hover:shadow-md transition-shadow ${sim.color}`}
            >
              <Icon size={28} className="mb-3" />
              <h3 className="font-semibold text-lg">{sim.title}</h3>
              <p className="text-sm mt-1 opacity-80">{sim.description}</p>
            </Link>
          )
        })}
      </div>
    </div>
  )
}
