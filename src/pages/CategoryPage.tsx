import { useMemo, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { LayoutGrid, List, Network } from 'lucide-react'
import { getCategoryBySlug, getTermsByCategory } from '@/data/glossary'
import { useGlossaryStore } from '@/stores/useGlossaryStore'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

type ViewMode = 'list' | 'mindmap'
type FilterType = 'all' | 'substantivo' | 'verbo'

const CategoryPage = () => {
  const { slug } = useParams<{ slug: string }>()
  const category = useMemo(() => getCategoryBySlug(slug || ''), [slug])
  const allTerms = useMemo(() => getTermsByCategory(slug || ''), [slug])

  const { setSelectedTerm } = useGlossaryStore()

  const [viewMode, setViewMode] = useState<ViewMode>('list')
  const [filterType, setFilterType] = useState<FilterType>('all')

  const filteredTerms = useMemo(() => {
    if (filterType === 'all') return allTerms
    return allTerms.filter((t) => t.type === filterType)
  }, [allTerms, filterType])

  if (!category) {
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
              <BreadcrumbPage>{category.name}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b pb-6">
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-primary/10 rounded-xl text-primary">
                <category.icon className="w-8 h-8" />
              </div>
              <h1 className="text-3xl font-bold tracking-tight text-primary">{category.name}</h1>
            </div>
            <p className="text-muted-foreground max-w-2xl text-lg">{category.description}</p>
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
            <TabsTrigger value="all">Todos ({allTerms.length})</TabsTrigger>
            <TabsTrigger value="substantivo">Substantivos</TabsTrigger>
            <TabsTrigger value="verbo">Verbos</TabsTrigger>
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
                      term.type === 'substantivo'
                        ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300'
                        : 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-300'
                    }
                  >
                    {term.type === 'substantivo' ? 'Sub.' : 'Ver.'}
                  </Badge>
                </div>
                <CardTitle className="text-lg group-hover:text-primary transition-colors">
                  {term.name}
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
              {category.name}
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
                    term.type === 'substantivo'
                      ? 'border-blue-200 group-hover:border-blue-500'
                      : 'border-orange-200 group-hover:border-orange-500',
                  )}
                >
                  <span className="font-semibold text-sm block truncate" title={term.name}>
                    {term.name}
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
