export type Condicao =
  | 'Novo'
  | 'Bom estado'
  | 'Seminovo'
  | 'Usado - bom estado'
  | 'Usado - necessita reparos'

export interface Doador {
  nome: string
  projeto: string
  rating: number
  avaliacoes: number
  membroDesde: string
}

export interface Material {
  id: number
  titulo: string
  condicao: Condicao
  quantidade: string
  localizacao: string
  publicado: string
  imagem: string
  categoria: string
  // campos extras usados na tela de detalhe
  dataPublicacao?: string
  tipoRetirada?: string
  galeria?: string[]
  tags?: string[]
  descricao?: string
  detalhes?: string[]
  doador?: Doador
}

export type StatusRetirada = 'Aguardando' | 'Agendada' | 'Concluída'

export interface Retirada {
  id: string
  material: string
  local: string
  solicitada: string
  agendada: string
  status: StatusRetirada
}

export type Tab = 'Início' | 'Materiais' | 'Publicar sobra' | 'Retiradas' | 'Impacto'
