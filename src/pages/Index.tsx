import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Search, ChevronRight, BookOpen } from 'lucide-react'
import { useGlossaryStore } from '@/stores/useGlossaryStore'
import { getRandomTerm } from '@/services/terms'
import { useStages } from '@/hooks/use-stages'
import type { Term } from '@/types'
import { getIconByName } from '@/lib/icons'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Skeleton } from '@/components/ui/skeleton'

const Index = () => {
  const { setIsSearchOpen, setSelectedTerm } = useGlossaryStore()
  const { stages, loading: stagesLoading } = useStages()
  const [dailyTerm, setDailyTerm] = useState<Term | null>(null)
  const [termLoading, setTermLoading] = useState(true)

  useEffect(() => {
    getRandomTerm().then((term) => {
      setDailyTerm(term)
      setTermLoading(false)
    })
  }, [])

  return (
    <div className="container max-w-6xl mx-auto py-8 px-4 md:py-12 space-y-16 animate-fade-in-up">
      {/* Hero Section */}
      <section className="text-center space-y-6 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent text-sm font-medium mb-4">
          <BookOpen className="w-4 h-4" />A enciclopédia definitiva da obra
        </div>
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-primary">
          EngHub - Glossário da Construção
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
          Domine o vocabulário técnico de engenharia e arquitetura. Explore termos organizados pelo
          ciclo de vida da obra.
        </p>

        <div className="pt-4 max-w-xl mx-auto">
          <Button
            size="lg"
            className="w-full h-14 text-lg rounded-full shadow-lg hover:shadow-xl transition-all"
            onClick={() => setIsSearchOpen(true)}
          >
            <Search className="mr-2 w-5 h-5" />
            Buscar termos, materiais ou processos...
          </Button>
        </div>
      </section>

      <div className="grid md:grid-cols-12 gap-8 items-start">
        {/* Organogram / Lifecycle Grid */}
        <section className="md:col-span-8 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-semibold tracking-tight flex items-center gap-2">
              <span className="w-2 h-6 bg-primary rounded-full"></span>
              Ciclo de Vida da Obra
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {stagesLoading
              ? Array.from({ length: 4 }).map((_, i) => (
                  <Skeleton key={i} className="h-40 w-full rounded-xl" />
                ))
              : stages.map((stage, index) => {
                  const Icon = getIconByName(stage.icon_name)
                  return (
                    <Link key={stage.id} to={`/etapa/${stage.slug}`} className="group block h-full">
                      <Card className="h-full transition-all duration-300 hover:border-primary/50 hover:shadow-elevation relative overflow-hidden bg-card">
                        <div className="absolute top-0 left-0 w-1 h-full bg-border group-hover:bg-primary transition-colors" />
                        <CardHeader className="pb-3 pl-6">
                          <div className="flex items-center gap-3 mb-2">
                            <div className="p-2 bg-primary/10 rounded-lg text-primary">
                              <Icon className="w-5 h-5" />
                            </div>
                            <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest">
                              Fase 0{index + 1}
                            </span>
                          </div>
                          <CardTitle className="text-lg group-hover:text-primary transition-colors">
                            {stage.name}
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="pl-6 pb-6">
                          <CardDescription className="line-clamp-2">
                            {stage.description}
                          </CardDescription>
                        </CardContent>
                      </Card>
                    </Link>
                  )
                })}
          </div>
        </section>

        {/* Sidebar widgets (Daily Term) */}
        <aside className="md:col-span-4 space-y-6">
          {termLoading ? (
            <Skeleton className="h-64 w-full rounded-xl" />
          ) : dailyTerm ? (
            <Card className="border-accent/20 bg-accent/5 shadow-none overflow-hidden">
              <div className="h-1 w-full bg-accent" />
              <CardHeader>
                <div className="flex items-center justify-between mb-2">
                  <Badge
                    variant="outline"
                    className="text-accent border-accent/30 font-semibold bg-background"
                  >
                    Termo em Destaque
                  </Badge>
                </div>
                <CardTitle className="text-xl">{dailyTerm.term}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="aspect-video rounded-md overflow-hidden bg-muted">
                  <img
                    src={
                      dailyTerm.illustration_url ||
                      'https://img.usecurling.com/p/600/400?q=construction%20tools&color=gray'
                    }
                    alt={dailyTerm.term}
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="text-sm text-muted-foreground line-clamp-3">{dailyTerm.definition}</p>
                <Button
                  variant="ghost"
                  className="w-full justify-between text-primary hover:text-primary hover:bg-primary/10"
                  onClick={() => setSelectedTerm(dailyTerm)}
                >
                  Ler definição completa
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </CardContent>
            </Card>
          ) : null}

          <Card className="bg-primary text-primary-foreground border-none">
            <CardHeader>
              <CardTitle className="text-lg">Contribua com o Glossário</CardTitle>
              <CardDescription className="text-primary-foreground/80">
                Não encontrou um termo da sua região? Ajude a expandir nossa base.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button
                variant="secondary"
                className="w-full bg-background text-foreground hover:bg-background/90"
              >
                Sugerir Termo
              </Button>
            </CardContent>
          </Card>
        </aside>
      </div>
    </div>
  )
}

export default Index
