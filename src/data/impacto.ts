// Série do gráfico "Evolução mensal de retiradas (kg)".
// Valores ilustrativos (mesma tendência crescente do mockup).
export interface PontoMensal {
  mes: string
  kg: number
  retiradas: number
}

export const evolucaoMensal: PontoMensal[] = [
  { mes: 'Dez/23', kg: 16000, retiradas: 300 },
  { mes: 'Jan/24', kg: 20000, retiradas: 420 },
  { mes: 'Fev/24', kg: 24000, retiradas: 540 },
  { mes: 'Mar/24', kg: 29000, retiradas: 660 },
  { mes: 'Abr/24', kg: 34000, retiradas: 780 },
  { mes: 'Mai/24', kg: 40000, retiradas: 880 },
]

// Bolhas do "mapa" de distribuição (posição relativa em % + valor).
export interface Bolha {
  top: string
  left: string
  valor: number
}

export const bolhasDistribuicao: Bolha[] = [
  { top: '20%', left: '15%', valor: 32 },
  { top: '60%', left: '30%', valor: 63 },
  { top: '40%', left: '52%', valor: 45 },
  { top: '80%', left: '45%', valor: 12 },
  { top: '15%', left: '72%', valor: 22 },
  { top: '50%', left: '64%', valor: 27 },
  { top: '66%', left: '85%', valor: 36 },
]

export const kpis = [
  { icon: 'recycle', cor: 'green', valor: '12.580 kg', titulo: 'Materiais reaproveitados', sub: 'Total acumulado' },
  { icon: 'leaf', cor: 'blue', valor: '245.760 kg', titulo: 'Kg desviados do descarte', sub: 'Equivalente a 245,7 toneladas' },
  { icon: 'dollar', cor: 'amber', valor: 'R$ 78.450', titulo: 'Economia estimada', sub: 'Para comunidade' },
  { icon: 'users', cor: 'orange', valor: '3.842', titulo: 'Retiradas concluídas', sub: 'Com impacto positivo' },
  { icon: 'user', cor: 'green', valor: '1.256', titulo: 'Usuários ativos', sub: 'Nos últimos 6 meses' },
] as const

export const beneficios = {
  ambiental: [
    { icon: 'leaf', valor: '245.760 kg', label: 'Kg desviados do descarte' },
    { icon: 'tree', valor: '180', label: 'Árvores preservadas' },
    { icon: 'droplet', valor: '320.000 L', label: 'De água economizada' },
  ],
  economico: [
    { icon: 'dollar', valor: 'R$ 78.450', label: 'Economia estimada' },
    { icon: 'dollar', valor: 'R$ 26.150', label: 'Economia para usuários' },
    { icon: 'trend', valor: '+ 22%', label: 'Crescimento no mês' },
  ],
  social: [
    { icon: 'users', valor: '3.842', label: 'Retiradas concluídas' },
    { icon: 'user', valor: '1.256', label: 'Usuários ativos' },
    { icon: 'message', valor: '42', label: 'Instituições atendidas' },
  ],
} as const

export const operacional = [
  { icon: 'truck', valor: '96%', label: 'Taxa de conclusão de retiradas' },
  { icon: 'clock', valor: '2,4', unidade: 'dias', label: 'Tempo médio entre solicitação e retirada' },
  { icon: 'check', valor: '98%', label: 'Satisfação dos usuários' },
  { icon: 'message', valor: '512', label: 'Interações na comunidade' },
] as const
