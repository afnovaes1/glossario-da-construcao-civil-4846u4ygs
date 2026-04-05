import React, { createContext, useContext, useState, ReactNode } from 'react'
import { Term } from '@/data/glossary'

interface GlossaryState {
  selectedTerm: Term | null
  setSelectedTerm: (term: Term | null) => void
  isSearchOpen: boolean
  setIsSearchOpen: (isOpen: boolean) => void
}

const GlossaryContext = createContext<GlossaryState | undefined>(undefined)

export function GlossaryProvider({ children }: { children: ReactNode }) {
  const [selectedTerm, setSelectedTerm] = useState<Term | null>(null)
  const [isSearchOpen, setIsSearchOpen] = useState(false)

  return (
    <GlossaryContext.Provider
      value={{ selectedTerm, setSelectedTerm, isSearchOpen, setIsSearchOpen }}
    >
      {children}
    </GlossaryContext.Provider>
  )
}

export function useGlossaryStore() {
  const context = useContext(GlossaryContext)
  if (context === undefined) {
    throw new Error('useGlossaryStore must be used within a GlossaryProvider')
  }
  return context
}
