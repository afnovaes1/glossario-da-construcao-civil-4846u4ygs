export interface Stage {
  id: string
  name: string
  slug: string
  description: string
  icon_name: string
  order: number
  created: string
  updated: string
}

export interface Term {
  id: string
  term: string
  definition: string
  type: 'Substantivo' | 'Verbo'
  stage_id: string
  illustration_url: string
  created: string
  updated: string
  expand?: {
    stage_id?: Stage
  }
}
