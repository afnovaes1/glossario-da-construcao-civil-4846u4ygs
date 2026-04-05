import pb from '@/lib/pocketbase/client'
import type { Stage } from '@/types'

export const getStages = async (): Promise<Stage[]> => {
  return pb.collection('stages').getFullList({ sort: 'order' })
}

export const getStageBySlug = async (slug: string): Promise<Stage | null> => {
  try {
    return await pb.collection('stages').getFirstListItem(`slug="${slug}"`)
  } catch {
    return null
  }
}
