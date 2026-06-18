import type { Condicao, StatusRetirada } from '../types'

// Cor do badge derivada da condição — fonte única de verdade,
// em vez de espalhar classes Tailwind pelos dados.
export function conditionClasses(condicao: Condicao): string {
  switch (condicao) {
    case 'Novo':
    case 'Bom estado':
      return 'text-green-700 bg-green-100'
    case 'Seminovo':
      return 'text-amber-700 bg-amber-100'
    case 'Usado - bom estado':
      return 'text-blue-700 bg-blue-100'
    case 'Usado - necessita reparos':
      return 'text-orange-700 bg-orange-100'
    default:
      return 'text-gray-700 bg-gray-100'
  }
}

export function statusClasses(status: StatusRetirada): string {
  switch (status) {
    case 'Aguardando':
      return 'text-amber-700 bg-amber-100'
    case 'Agendada':
      return 'text-blue-700 bg-blue-100'
    case 'Concluída':
      return 'text-green-700 bg-green-100'
    default:
      return 'text-gray-700 bg-gray-100'
  }
}
