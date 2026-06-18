import { conditionClasses } from '../lib/conditions'
import type { Condicao } from '../types'

interface ConditionBadgeProps {
  condicao: Condicao
  size?: 'sm' | 'md'
}

export default function ConditionBadge({ condicao, size = 'sm' }: ConditionBadgeProps) {
  const pad = size === 'md' ? 'px-2.5 py-1 text-xs' : 'px-2 py-0.5 text-xs'
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded font-medium ${pad} ${conditionClasses(condicao)}`}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-current opacity-70" />
      {condicao}
    </span>
  )
}
