import { useState, useEffect } from 'react'
import { getStages } from '@/services/stages'
import type { Stage } from '@/types'

export function useStages() {
  const [stages, setStages] = useState<Stage[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let mounted = true
    getStages()
      .then((data) => {
        if (mounted) {
          setStages(data)
          setLoading(false)
        }
      })
      .catch((err) => {
        console.error(err)
        if (mounted) setLoading(false)
      })
    return () => {
      mounted = false
    }
  }, [])

  return { stages, loading }
}
