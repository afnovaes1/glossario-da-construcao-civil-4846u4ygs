import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search } from 'lucide-react'
import { useGlossaryStore } from '@/stores/useGlossaryStore'
import { TERMS, CATEGORIES } from '@/data/glossary'
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/components/ui/command'
import { Button } from '@/components/ui/button'

export function GlobalSearch() {
  const { isSearchOpen, setIsSearchOpen, setSelectedTerm } = useGlossaryStore()
  const navigate = useNavigate()

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        setIsSearchOpen(!isSearchOpen)
      }
    }
    document.addEventListener('keydown', down)
    return () => document.removeEventListener('keydown', down)
  }, [isSearchOpen, setIsSearchOpen])

  return (
    <>
      <Button
        variant="outline"
        className="relative h-9 w-full justify-start rounded-[0.5rem] bg-background text-sm font-normal text-muted-foreground shadow-none sm:pr-12 md:w-40 lg:w-64"
        onClick={() => setIsSearchOpen(true)}
      >
        <span className="hidden lg:inline-flex">Buscar termo...</span>
        <span className="inline-flex lg:hidden">Buscar...</span>
        <kbd className="pointer-events-none absolute right-[0.3rem] top-[0.3rem] hidden h-6 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium opacity-100 sm:flex">
          <span className="text-xs">⌘</span>K
        </kbd>
      </Button>

      <CommandDialog open={isSearchOpen} onOpenChange={setIsSearchOpen}>
        <CommandInput placeholder="Digite um termo, exemplo: Sapata, Locar..." />
        <CommandList>
          <CommandEmpty>Nenhum termo encontrado.</CommandEmpty>

          <CommandGroup heading="Termos Populares">
            {TERMS.slice(0, 5).map((term) => (
              <CommandItem
                key={term.id}
                onSelect={() => {
                  setIsSearchOpen(false)
                  setSelectedTerm(term)
                }}
                className="flex items-center gap-2 cursor-pointer"
              >
                <Search className="w-4 h-4 text-muted-foreground" />
                <span>{term.name}</span>
                <span className="text-xs text-muted-foreground ml-auto">
                  {term.type === 'substantivo' ? 'N' : 'V'}
                </span>
              </CommandItem>
            ))}
          </CommandGroup>

          <CommandGroup heading="Categorias (Etapas)">
            {CATEGORIES.map((cat) => (
              <CommandItem
                key={cat.id}
                onSelect={() => {
                  setIsSearchOpen(false)
                  navigate(`/etapa/${cat.slug}`)
                }}
                className="flex items-center gap-2 cursor-pointer"
              >
                <cat.icon className="w-4 h-4 text-primary" />
                <span>{cat.name}</span>
                <span className="text-xs text-muted-foreground ml-auto">Etapa</span>
              </CommandItem>
            ))}
          </CommandGroup>
        </CommandList>
      </CommandDialog>
    </>
  )
}
