import { useEffect, useState, useMemo } from 'react'
import { useParams, Link } from 'react-router-dom'
import { List, Network } from 'lucide-react'
import { getStageBySlug } from '@/services/stages'
import { getTermsByStage } from '@/services/terms'
import { useGlossaryStore } from '@/stores/useGlossaryStore'
import { useRealtime } from '@/hooks/use-realtime'
import { getIconByName } from '@/lib/icons'
import type { Stage, Term } from '@/types'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Skeleton } from '@/components/ui/skeleton'
import { cn } from '@/lib/utils'

type ViewMode = 'list' | 'mindmap'
type FilterType = 'all' | 'Substantivo' | 'Verbo'

const CategoryPage = () => {
  const { slug } = useParams<{ slug: string }>()
  const [stage, setStage] = useState<Stage | null>(null)
  const [terms, setTerms] = useState<Term[]>([])
  const [loading, setLoading] = useState(true)

  const { setSelectedTerm } = useGlossaryStore()
  const [viewMode, setViewMode] = useState<ViewMode>('list')
  const [filterType, setFilterType] = useState<FilterType>('all')

  const loadData = async () => {
    if (!slug) return
    setLoading(true)
    const s = await getStageBySlug(slug)
    setStage(s)
    if (s) {
      const t = await getTermsByStage(s.id)
      setTerms(t)
    }
    setLoading(false)
  }

  useEffect(() => {
    loadData()
  }, [slug])

  useRealtime('terms', () => {
    if (stage) {
      getTermsByStage(stage.id).then(setTerms)
    }
  })

  const filteredTerms = useMemo(() => {
    let result = terms
    if (filterType !== 'all') {
      result = terms.filter((t) => t.type === filterType)
    }
    return result.sort((a, b) => a.term.localeCompare(b.term))
  }, [terms, filterType])

  if (loading) {
    return (
      <div className="container max-w-5xl mx-auto py-8 px-4 space-y-8">
        <Skeleton className="h-8 w-64" />
        <Skeleton className="h-32 w-full" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <Skeleton className="h-32 w-full" />
          <Skeleton className="h-32 w-full" />
          <Skeleton className="h-32 w-full" />
        </div>
      </div>
    )
  }

  if (!stage) {
    return (
      <div className="flex-1 flex items-center justify-center p-8 text-center">
        <div>
          <h2 className="text-2xl font-bold text-muted-foreground mb-2">Etapa não encontrada</h2>
          <Link to="/" className="text-primary hover:underline">
            Voltar ao Início
          </Link>
        </div>
      </div>
    )
  }

  const StageIcon = getIconByName(stage.icon_name)

  return (
    <div className="container max-w-5xl mx-auto py-8 px-4 space-y-8 animate-fade-in">
      {/* Header & Breadcrumbs */}
      <div className="space-y-4">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink asChild>
                <Link to="/">Início</Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>{stage.name}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b pb-6">
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-primary/10 rounded-xl text-primary">
                <StageIcon className="w-8 h-8" />
              </div>
              <h1 className="text-3xl font-bold tracking-tight text-primary">{stage.name}</h1>
            </div>
            <p className="text-muted-foreground max-w-2xl text-lg">{stage.description}</p>
          </div>
        </div>
      </div>

      {/* Filters & View Toggles */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 sticky top-16 bg-background/95 backdrop-blur z-20 py-4 -mx-4 px-4 sm:mx-0 sm:px-0 border-b sm:border-none">
        <Tabs
          value={filterType}
          onValueChange={(v) => setFilterType(v as FilterType)}
          className="w-full sm:w-auto"
        >
          <TabsList className="grid w-full grid-cols-3 sm:w-[400px]">
            <TabsTrigger value="all">Todos ({terms.length})</TabsTrigger>
            <TabsTrigger value="Substantivo">Substantivos</TabsTrigger>
            <TabsTrigger value="Verbo">Verbos</TabsTrigger>
          </TabsList>
        </Tabs>

        <div className="flex items-center bg-muted rounded-md p-1">
          <button
            onClick={() => setViewMode('list')}
            className={cn(
              'px-3 py-1.5 text-sm font-medium rounded flex items-center gap-2 transition-all',
              viewMode === 'list'
                ? 'bg-background shadow-sm text-foreground'
                : 'text-muted-foreground hover:text-foreground',
            )}
          >
            <List className="w-4 h-4" />
            <span className="hidden sm:inline">Lista</span>
          </button>
          <button
            onClick={() => setViewMode('mindmap')}
            className={cn(
              'px-3 py-1.5 text-sm font-medium rounded flex items-center gap-2 transition-all',
              viewMode === 'mindmap'
                ? 'bg-background shadow-sm text-foreground'
                : 'text-muted-foreground hover:text-foreground',
            )}
          >
            <Network className="w-4 h-4" />
            <span className="hidden sm:inline">Mapa Mental</span>
          </button>
        </div>
      </div>

      {/* Content Area */}
      {filteredTerms.length === 0 ? (
        <div className="text-center py-20 border-2 border-dashed rounded-xl border-border">
          <p className="text-muted-foreground">Nenhum termo encontrado com estes filtros.</p>
        </div>
      ) : viewMode === 'list' ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 animate-slide-up">
          {filteredTerms.map((term) => (
            <Card
              key={term.id}
              className="group cursor-pointer hover:border-primary/50 hover:shadow-md transition-all h-full flex flex-col"
              onClick={() => setSelectedTerm(term)}
            >
              <CardHeader className="pb-3 flex-1">
                <div className="flex justify-between items-start mb-2">
                  <Badge
                    variant="secondary"
                    className={
                      term.type === 'Substantivo'
                        ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300'
                        : 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-300'
                    }
                  >
                    {term.type === 'Substantivo' ? 'Sub.' : 'Ver.'}
                  </Badge>
                </div>
                <CardTitle className="text-lg group-hover:text-primary transition-colors">
                  {term.term}
                </CardTitle>
                <CardDescription className="line-clamp-2 mt-2 text-sm">
                  {term.definition}
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      ) : (
        <div className="relative py-12 px-4 border rounded-xl bg-slate-50/50 dark:bg-slate-900/20 overflow-x-auto min-h-[400px] animate-fade-in flex flex-col items-center">
          {/* Central Root Node */}
          <div className="relative z-10 mb-16">
            <div className="px-6 py-3 bg-primary text-primary-foreground font-bold rounded-full shadow-lg border-4 border-background">
              {stage.name}
            </div>
            {/* Main vertical line */}
            <div className="absolute top-full left-1/2 w-0.5 h-16 bg-border -translate-x-1/2" />
          </div>

          {/* Children Nodes Grid */}
          <div className="relative w-full max-w-4xl grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-x-4 gap-y-12">
            {/* Horizontal connecting line */}
            <div className="absolute top-0 left-[10%] right-[10%] h-0.5 bg-border -translate-y-full" />

            {filteredTerms.map((term) => (
              <div
                key={term.id}
                className="relative flex flex-col items-center group cursor-pointer"
                onClick={() => setSelectedTerm(term)}
              >
                {/* Vertical drop line */}
                <div className="absolute -top-12 left-1/2 w-0.5 h-12 bg-border -translate-x-1/2 group-hover:bg-primary transition-colors" />

                <div
                  className={cn(
                    'px-4 py-2 rounded-lg border-2 bg-background shadow-sm text-center w-full transition-all group-hover:-translate-y-1 group-hover:shadow-md',
                    term.type === 'Substantivo'
                      ? 'border-blue-200 group-hover:border-blue-500'
                      : 'border-orange-200 group-hover:border-orange-500',
                  )}
                >
                  <span className="font-semibold text-sm block truncate" title={term.term}>
                    {term.term}
                  </span>
                  <span className="text-[10px] text-muted-foreground uppercase">{term.type}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default CategoryPage
