import { useGlossaryStore } from '@/stores/useGlossaryStore'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from '@/components/ui/sheet'
import { Badge } from '@/components/ui/badge'
import { getCategoryBySlug, getTermById } from '@/data/glossary'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Separator } from '@/components/ui/separator'

export function TermDetailSheet() {
  const { selectedTerm, setSelectedTerm } = useGlossaryStore()

  if (!selectedTerm) return null

  const category = getCategoryBySlug(selectedTerm.categorySlug)
  const relatedTerms = selectedTerm.relatedIds.map((id) => getTermById(id)).filter(Boolean)

  return (
    <Sheet open={!!selectedTerm} onOpenChange={(open) => !open && setSelectedTerm(null)}>
      <SheetContent className="w-full sm:max-w-md md:max-w-lg lg:max-w-xl flex flex-col p-0">
        <ScrollArea className="h-full">
          <div className="p-6">
            <SheetHeader className="mb-6 text-left space-y-4">
              <div className="flex items-center gap-2">
                <Badge
                  variant="secondary"
                  className={
                    selectedTerm.type === 'substantivo'
                      ? 'bg-blue-100 text-blue-800 hover:bg-blue-100 dark:bg-blue-900/30 dark:text-blue-300'
                      : 'bg-orange-100 text-orange-800 hover:bg-orange-100 dark:bg-orange-900/30 dark:text-orange-300'
                  }
                >
                  {selectedTerm.type === 'substantivo' ? 'Substantivo' : 'Verbo'}
                </Badge>
                {category && (
                  <Badge
                    variant="outline"
                    className="text-muted-foreground border-muted-foreground/30"
                  >
                    <category.icon className="w-3 h-3 mr-1" />
                    {category.name}
                  </Badge>
                )}
              </div>
              <SheetTitle className="text-3xl font-bold tracking-tight text-primary">
                {selectedTerm.name}
              </SheetTitle>
              <SheetDescription className="text-base text-foreground/80 leading-relaxed">
                {selectedTerm.definition}
              </SheetDescription>
            </SheetHeader>

            <div className="space-y-6">
              <div className="overflow-hidden rounded-xl border border-border/50 bg-muted/30 aspect-video relative">
                <img
                  src={selectedTerm.imageUrl}
                  alt={`Ilustração de ${selectedTerm.name}`}
                  className="w-full h-full object-cover animate-fade-in"
                />
              </div>

              {selectedTerm.synonyms && selectedTerm.synonyms.length > 0 && (
                <div>
                  <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                    Sinônimos & Variações
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedTerm.synonyms.map((syn) => (
                      <Badge key={syn} variant="secondary" className="font-normal bg-secondary/50">
                        {syn}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              {relatedTerms.length > 0 && (
                <>
                  <Separator className="my-6" />
                  <div>
                    <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">
                      Termos Relacionados
                    </h4>
                    <div className="grid gap-2">
                      {relatedTerms.map(
                        (term) =>
                          term && (
                            <button
                              key={term.id}
                              onClick={() => setSelectedTerm(term)}
                              className="flex items-center justify-between p-3 rounded-lg border border-border hover:border-primary/50 hover:bg-primary/5 transition-colors text-left group"
                            >
                              <span className="font-medium group-hover:text-primary transition-colors">
                                {term.name}
                              </span>
                              <span className="text-xs text-muted-foreground">Ver detalhes →</span>
                            </button>
                          ),
                      )}
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </ScrollArea>
      </SheetContent>
    </Sheet>
  )
}
