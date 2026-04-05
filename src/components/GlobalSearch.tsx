import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search } from 'lucide-react'
import { useGlossaryStore } from '@/stores/useGlossaryStore'
import { searchTerms } from '@/services/terms'
import { useStages } from '@/hooks/use-stages'
import type { Term } from '@/types'
import { getIconByName } from '@/lib/icons'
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
  const { stages } = useStages()
  const navigate = useNavigate()

  const [query, setQuery] = useState('')
  const [results, setResults] = useState<Term[]>([])
  const [loading, setLoading] = useState(false)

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

  useEffect(() => {
    if (!query.trim()) {
      setResults([])
      return
    }
    setLoading(true)
    const timer = setTimeout(() => {
      searchTerms(query).then((res) => {
        setResults(res)
        setLoading(false)
      })
    }, 300)
    return () => clearTimeout(timer)
  }, [query])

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
        <CommandInput
          placeholder="Digite um termo ou definição..."
          value={query}
          onValueChange={setQuery}
        />
        <CommandList>
          {loading && (
            <div className="p-4 text-center text-sm text-muted-foreground">Buscando...</div>
          )}
          {!loading && query && results.length === 0 && (
            <CommandEmpty>Nenhum termo encontrado.</CommandEmpty>
          )}

          {!query && (
            <CommandGroup heading="Categorias (Etapas da Obra)">
              {stages.map((cat) => {
                const Icon = getIconByName(cat.icon_name)
                return (
                  <CommandItem
                    key={cat.id}
                    onSelect={() => {
                      setIsSearchOpen(false)
                      navigate(`/etapa/${cat.slug}`)
                    }}
                    className="flex items-center gap-2 cursor-pointer"
                  >
                    <Icon className="w-4 h-4 text-primary shrink-0" />
                    <span>{cat.name}</span>
                    <span className="text-xs text-muted-foreground ml-auto">Etapa</span>
                  </CommandItem>
                )
              })}
            </CommandGroup>
          )}

          {results.length > 0 && (
            <CommandGroup heading="Resultados da Busca">
              {results.map((term) => (
                <CommandItem
                  key={term.id}
                  onSelect={() => {
                    setIsSearchOpen(false)
                    setSelectedTerm(term)
                  }}
                  className="flex items-center gap-2 cursor-pointer"
                >
                  <Search className="w-4 h-4 text-muted-foreground shrink-0" />
                  <div className="flex flex-col">
                    <span>{term.term}</span>
                    <span className="text-xs text-muted-foreground line-clamp-1">
                      {term.definition}
                    </span>
                  </div>
                  <span className="text-xs text-muted-foreground ml-auto whitespace-nowrap">
                    {term.type === 'Substantivo' ? 'N' : 'V'}
                  </span>
                </CommandItem>
              ))}
            </CommandGroup>
          )}
        </CommandList>
      </CommandDialog>
    </>
  )
}
