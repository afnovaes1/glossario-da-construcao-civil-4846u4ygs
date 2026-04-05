import { useGlossaryStore } from '@/stores/useGlossaryStore'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from '@/components/ui/sheet'
import { Badge } from '@/components/ui/badge'
import { ScrollArea } from '@/components/ui/scroll-area'
import { getIconByName } from '@/lib/icons'

export function TermDetailSheet() {
  const { selectedTerm, setSelectedTerm } = useGlossaryStore()

  if (!selectedTerm) return null

  const stage = selectedTerm.expand?.stage_id
  const StageIcon = stage ? getIconByName(stage.icon_name) : null
  const imgUrl =
    selectedTerm.illustration_url ||
    'https://img.usecurling.com/p/800/600?q=construction%20blueprint&color=gray'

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
                    selectedTerm.type === 'Substantivo'
                      ? 'bg-blue-100 text-blue-800 hover:bg-blue-100 dark:bg-blue-900/30 dark:text-blue-300'
                      : 'bg-orange-100 text-orange-800 hover:bg-orange-100 dark:bg-orange-900/30 dark:text-orange-300'
                  }
                >
                  {selectedTerm.type === 'Substantivo' ? 'Substantivo' : 'Verbo'}
                </Badge>
                {stage && StageIcon && (
                  <Badge
                    variant="outline"
                    className="text-muted-foreground border-muted-foreground/30 truncate"
                  >
                    <StageIcon className="w-3 h-3 mr-1 shrink-0" />
                    {stage.name}
                  </Badge>
                )}
              </div>
              <SheetTitle className="text-3xl font-bold tracking-tight text-primary">
                {selectedTerm.term}
              </SheetTitle>
              <SheetDescription className="text-base text-foreground/80 leading-relaxed">
                {selectedTerm.definition}
              </SheetDescription>
            </SheetHeader>

            <div className="space-y-6">
              <div className="overflow-hidden rounded-xl border border-border/50 bg-muted/30 aspect-video relative flex items-center justify-center">
                <img
                  src={imgUrl}
                  alt={`Ilustração de ${selectedTerm.term}`}
                  className="w-full h-full object-cover animate-fade-in"
                  onError={(e) => {
                    e.currentTarget.src = 'https://img.usecurling.com/p/800/600?q=tools&color=gray'
                  }}
                />
              </div>
            </div>
          </div>
        </ScrollArea>
      </SheetContent>
    </Sheet>
  )
}
