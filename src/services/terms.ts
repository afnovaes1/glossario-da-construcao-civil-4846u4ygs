import pb from '@/lib/pocketbase/client'
import type { Term } from '@/types'

export const getTermsByStage = async (stageId: string): Promise<Term[]> => {
  return pb.collection('terms').getFullList({
    filter: `stage_id="${stageId}"`,
    sort: 'term',
    expand: 'stage_id',
  })
}

export const searchTerms = async (query: string): Promise<Term[]> => {
  if (!query.trim()) return []
  return pb
    .collection('terms')
    .getList<Term>(1, 20, {
      filter: `term ~ "${query}" || definition ~ "${query}"`,
      expand: 'stage_id',
    })
    .then((res) => res.items)
}

export const getRandomTerm = async (): Promise<Term | null> => {
  try {
    const result = await pb.collection('terms').getList<Term>(1, 1, {
      sort: '@random',
      expand: 'stage_id',
    })
    return result.items[0] || null
  } catch {
    return null
  }
}
