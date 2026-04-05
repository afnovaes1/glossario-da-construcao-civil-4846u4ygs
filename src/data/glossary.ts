import {
  Map,
  Shovel,
  Building2,
  BrickWall,
  Zap,
  Paintbrush,
  Sparkles,
  type LucideIcon,
} from 'lucide-react'

export type TermType = 'substantivo' | 'verbo'

export interface Term {
  id: string
  name: string
  type: TermType
  definition: string
  categorySlug: string
  imageUrl: string
  synonyms: string[]
  relatedIds: string[]
}

export interface Category {
  id: string
  name: string
  slug: string
  icon: LucideIcon
  description: string
  order: number
}

export const CATEGORIES: Category[] = [
  {
    id: 'c1',
    name: 'Estudos e Topografia',
    slug: 'topografia',
    icon: Map,
    description: 'Fase inicial de reconhecimento e marcação do terreno.',
    order: 1,
  },
  {
    id: 'c2',
    name: 'Infraestrutura e Fundações',
    slug: 'fundacoes',
    icon: Shovel,
    description: 'Bases que transmitem as cargas da obra para o solo.',
    order: 2,
  },
  {
    id: 'c3',
    name: 'Superestrutura',
    slug: 'superestrutura',
    icon: Building2,
    description: 'Esqueleto da obra (pilares, vigas, lajes).',
    order: 3,
  },
  {
    id: 'c4',
    name: 'Vedações e Alvenaria',
    slug: 'vedacoes',
    icon: BrickWall,
    description: 'Fechamento dos vãos e divisão de ambientes.',
    order: 4,
  },
  {
    id: 'c5',
    name: 'Instalações',
    slug: 'instalacoes',
    icon: Zap,
    description: 'Sistemas elétricos, hidráulicos e sanitários.',
    order: 5,
  },
  {
    id: 'c6',
    name: 'Revestimentos e Acabamentos',
    slug: 'acabamentos',
    icon: Paintbrush,
    description: 'Tratamento de superfícies e detalhes finais.',
    order: 6,
  },
  {
    id: 'c7',
    name: 'Limpeza e Entrega',
    slug: 'limpeza',
    icon: Sparkles,
    description: 'Finalização e preparo para uso do imóvel.',
    order: 7,
  },
]

export const TERMS: Term[] = [
  // Topografia
  {
    id: 't1',
    name: 'Gabarito',
    type: 'substantivo',
    categorySlug: 'topografia',
    definition:
      'Armação de madeira que cerca a futura construção, usada para marcar os eixos e limites das paredes e fundações.',
    imageUrl: 'https://img.usecurling.com/p/600/400?q=construction%20wood%20stakes',
    synonyms: ['Marcação', 'Tapume de locação'],
    relatedIds: ['t2'],
  },
  {
    id: 't2',
    name: 'Locar',
    type: 'verbo',
    categorySlug: 'topografia',
    definition:
      'Ato de transferir para o terreno as medidas e posições exatas indicadas no projeto arquitetônico e estrutural.',
    imageUrl: 'https://img.usecurling.com/p/600/400?q=surveyor%20measuring',
    synonyms: ['Marcar obra', 'Piquetar'],
    relatedIds: ['t1'],
  },

  // Fundações
  {
    id: 't3',
    name: 'Sapata',
    type: 'substantivo',
    categorySlug: 'fundacoes',
    definition:
      'Elemento de fundação rasa, de concreto armado, que tem a base em planta maior que a altura, usado para transmitir cargas ao solo.',
    imageUrl: 'https://img.usecurling.com/p/600/400?q=concrete%20footing',
    synonyms: ['Bloco de fundação'],
    relatedIds: ['t4'],
  },
  {
    id: 't4',
    name: 'Concretar',
    type: 'verbo',
    categorySlug: 'fundacoes',
    definition: 'Ato de lançar, espalhar e adensar o concreto fresco nas fôrmas da estrutura.',
    imageUrl: 'https://img.usecurling.com/p/600/400?q=pouring%20concrete',
    synonyms: ['Despejar concreto'],
    relatedIds: ['t3', 't5'],
  },
  {
    id: 't5',
    name: 'Viga Baldrame',
    type: 'substantivo',
    categorySlug: 'fundacoes',
    definition:
      'Viga de fundação, geralmente abaixo do nível do solo, que interliga as sapatas e suporta as paredes do pavimento térreo.',
    imageUrl: 'https://img.usecurling.com/p/600/400?q=ground%20beam%20construction',
    synonyms: ['Cinta de amarração'],
    relatedIds: ['t3'],
  },

  // Superestrutura
  {
    id: 't6',
    name: 'Pilar',
    type: 'substantivo',
    categorySlug: 'superestrutura',
    definition:
      'Elemento estrutural vertical responsável por receber as cargas das vigas e lajes e transferi-las para as fundações.',
    imageUrl: 'https://img.usecurling.com/p/600/400?q=concrete%20pillar',
    synonyms: ['Coluna'],
    relatedIds: ['t7'],
  },
  {
    id: 't7',
    name: 'Escorar',
    type: 'verbo',
    categorySlug: 'superestrutura',
    definition:
      'Sustentar provisoriamente uma estrutura (como lajes e vigas) com peças de madeira ou metal até que o concreto atinja resistência.',
    imageUrl: 'https://img.usecurling.com/p/600/400?q=construction%20shoring',
    synonyms: ['Cimbrar', 'Apoiar'],
    relatedIds: ['t6'],
  },

  // Vedações
  {
    id: 't8',
    name: 'Chapisco',
    type: 'substantivo',
    categorySlug: 'vedacoes',
    definition:
      'Camada áspera de argamassa (cimento e areia) aplicada sobre a alvenaria para garantir a aderência do reboco.',
    imageUrl: 'https://img.usecurling.com/p/600/400?q=rough%20cement%20wall',
    synonyms: ['Salpico'],
    relatedIds: ['t9'],
  },
  {
    id: 't9',
    name: 'Assentar',
    type: 'verbo',
    categorySlug: 'vedacoes',
    definition:
      'Colocar e fixar tijolos, blocos ou cerâmicas em seus devidos lugares utilizando argamassa.',
    imageUrl: 'https://img.usecurling.com/p/600/400?q=laying%20bricks',
    synonyms: ['Levantar parede'],
    relatedIds: ['t8'],
  },

  // Acabamentos
  {
    id: 't10',
    name: 'Reboco',
    type: 'substantivo',
    categorySlug: 'acabamentos',
    definition:
      'Camada final de argamassa aplicada sobre a parede para deixá-la plana, lisa e pronta para receber pintura.',
    imageUrl: 'https://img.usecurling.com/p/600/400?q=plastering%20wall',
    synonyms: ['Massa fina', 'Emboço (dependendo da região)'],
    relatedIds: ['t8'],
  },
  {
    id: 't11',
    name: 'Rejuntar',
    type: 'verbo',
    categorySlug: 'acabamentos',
    definition:
      'Preencher os espaços (juntas) entre os revestimentos (cerâmicas, porcelanatos) com material específico para vedar e dar acabamento.',
    imageUrl: 'https://img.usecurling.com/p/600/400?q=grouting%20tiles',
    synonyms: ['Tomar juntas'],
    relatedIds: [],
  },
]

export const getCategoryBySlug = (slug: string) => CATEGORIES.find((c) => c.slug === slug)
export const getTermsByCategory = (slug: string) => TERMS.filter((t) => t.categorySlug === slug)
export const getTermById = (id: string) => TERMS.find((t) => t.id === id)
export const getRandomTerm = () => TERMS[Math.floor(Math.random() * TERMS.length)]
