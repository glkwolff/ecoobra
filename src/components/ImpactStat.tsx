import Icon from './Icon'

type Cor = 'green' | 'blue' | 'orange'

const CIRCLE: Record<Cor, string> = {
  green: 'bg-green-600',
  blue: 'bg-blue-600',
  orange: 'bg-orange-500',
}

const NUMBER: Record<Cor, string> = {
  green: 'text-green-700',
  blue: 'text-blue-700',
  orange: 'text-orange-600',
}

interface ImpactStatProps {
  icon: string
  cor: Cor
  valor: string
  titulo: string
  sub: string
}

export default function ImpactStat({ icon, cor, valor, titulo, sub }: ImpactStatProps) {
  return (
    <div className="flex gap-4">
      <div className="mt-1">
        <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white shadow-sm ${CIRCLE[cor]}`}>
          <Icon name={icon} className="w-6 h-6" />
        </div>
      </div>
      <div>
        <div className={`text-2xl font-extrabold leading-none mb-1 ${NUMBER[cor]}`}>{valor}</div>
        <div className="text-sm font-semibold text-gray-800">{titulo}</div>
        <div className="text-xs text-gray-500">{sub}</div>
      </div>
    </div>
  )
}
