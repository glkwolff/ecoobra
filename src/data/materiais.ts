import type { Material } from '../types'

export const materiais: Material[] = [
  {
    id: 1,
    titulo: 'Tijolos cerâmicos',
    condicao: 'Bom estado',
    quantidade: '1.200 un.',
    localizacao: 'Curitiba, PR • 8 km',
    publicado: 'há 2 dias',
    categoria: 'Alvenaria',
    imagem:
      'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=400',
  },
  {
    id: 2,
    titulo: 'Pallets de madeira',
    condicao: 'Seminovo',
    quantidade: '25 un.',
    localizacao: 'São José dos Pinhais, PR • 12 km',
    publicado: 'há 1 dia',
    categoria: 'Madeira',
    imagem:
      'https://images.unsplash.com/photo-1506807604313-050dd02720b0?auto=format&fit=crop&q=80&w=400',
  },
  {
    id: 3,
    titulo: 'Porta de madeira maciça',
    condicao: 'Usado - bom estado',
    quantidade: '4 unidades',
    localizacao: 'Curitiba, PR • Bairro Xaxim',
    publicado: 'há 3 dias',
    categoria: 'Madeira',
    dataPublicacao: 'Publicado há 3 dias em 18/05/2025',
    tipoRetirada: 'Presencial no local',
    imagem:
      'https://images.unsplash.com/photo-1510006764491-9cbcd6c0cead?auto=format&fit=crop&q=80&w=800',
    galeria: [
      'https://images.unsplash.com/photo-1510006764491-9cbcd6c0cead?auto=format&fit=crop&q=80&w=400',
      'https://images.unsplash.com/photo-1509644851169-2acc08aa25b5?auto=format&fit=crop&q=80&w=400',
      'https://images.unsplash.com/photo-1534349762230-e0cadf78f5da?auto=format&fit=crop&q=80&w=400',
      'https://images.unsplash.com/photo-1600607686527-6fb886090705?auto=format&fit=crop&q=80&w=400',
    ],
    tags: ['Madeira'],
    descricao:
      'Porta de madeira maciça em ótimo estado de conservação. Ideal para reaproveitamento em projetos residenciais ou comerciais. Possui fechadura e dobradiças inclusas. Acabamento natural envernizado.',
    detalhes: [
      'Dimensões: 210 cm (A) x 90 cm (L) x 3,5 cm (E)',
      'Material: Madeira maciça',
      'Inclui: Fechadura, maçaneta e 3 dobradiças',
      'Cor: Imbuia',
      'Observação: Pequenas marcas de uso, sem danos estruturais.',
    ],
    doador: {
      nome: 'Construtora VerdeSul',
      projeto: 'Obra Residencial Parque das Árvores',
      rating: 4.8,
      avaliacoes: 32,
      membroDesde: 'mar/2024',
    },
  },
  {
    id: 4,
    titulo: 'Tubos PVC',
    condicao: 'Novo',
    quantidade: '30 un.',
    localizacao: 'Araucária, PR • 15 km',
    publicado: 'há 5 dias',
    categoria: 'Hidráulica',
    imagem:
      'https://images.unsplash.com/photo-1520698855428-11ecb55979bb?auto=format&fit=crop&q=80&w=400',
  },
  {
    id: 5,
    titulo: 'Telhas cerâmicas',
    condicao: 'Usado - bom estado',
    quantidade: '200 un.',
    localizacao: 'Campo Largo, PR • 18 km',
    publicado: 'há 4 dias',
    categoria: 'Cobertura',
    imagem:
      'https://images.unsplash.com/photo-1634151966141-8e01bd80cf28?auto=format&fit=crop&q=80&w=400',
  },
  {
    id: 6,
    titulo: 'Blocos de concreto',
    condicao: 'Usado - necessita reparos',
    quantidade: '150 un.',
    localizacao: 'Pinhais, PR • 9 km',
    publicado: 'há 2 dias',
    categoria: 'Alvenaria',
    imagem:
      'https://images.unsplash.com/photo-1590240402283-7d84877bc3be?auto=format&fit=crop&q=80&w=400',
  },
]
