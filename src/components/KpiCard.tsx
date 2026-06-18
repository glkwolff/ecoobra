import Icon from './Icon'

type Cor = 'green' | 'blue' | 'amber' | 'orange'

const CIRCLE: Record<Cor, string> = {
  green: 'bg-green-600',
  blue: 'bg-blue-600',
  amber: 'bg-amber-500',
  orange: 'bg-orange-500',
}

const NUMBER: Record<Cor, string> = {
  green: 'text-green-700',
  blue: 'text-blue-700',
  amber: 'text-amber-600',
  orange: 'text-orange-600',
}

interface KpiCardProps {
  icon: string
  cor: Cor
  valor: string
  titulo: string
  sub: string
}

export default function KpiCard({ icon, cor, valor, titulo, sub }: KpiCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 flex items-start gap-4">
      <div
        className={`w-12 h-12 rounded-full flex items-center justify-center text-white shrink-0 shadow-sm mt-0.5 ${CIRCLE[cor]}`}
      >
        <Icon name={icon} className="w-6 h-6" />
      </div>
      <div>
        <div className={`text-3xl font-extrabold leading-none mb-1 ${NUMBER[cor]}`}>{valor}</div>
        <div className="text-xs font-semibold text-gray-800">{titulo}</div>
        <div className="text-[10px] text-gray-500">{sub}</div>
      </div>
    </div>
  )
}
