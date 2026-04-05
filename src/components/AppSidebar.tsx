import { Link, useLocation } from 'react-router-dom'
import { BookA, HardHat, Home } from 'lucide-react'
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '@/components/ui/sidebar'
import { cn } from '@/lib/utils'
import { useStages } from '@/hooks/use-stages'
import { getIconByName } from '@/lib/icons'

export function AppSidebar() {
  const location = useLocation()
  const { stages } = useStages()

  return (
    <Sidebar>
      <SidebarHeader className="p-4 border-b border-border/50 bg-primary text-primary-foreground">
        <Link
          to="/"
          className="flex items-center gap-2 font-bold text-lg tracking-tight hover:opacity-90 transition-opacity"
        >
          <HardHat className="w-6 h-6 text-accent shrink-0" />
          <span className="truncate">EngHub - Glossário</span>
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="text-xs uppercase tracking-wider text-muted-foreground mt-4">
            Navegação
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild isActive={location.pathname === '/'}>
                  <Link to="/">
                    <Home className="w-4 h-4" />
                    <span>Início</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel className="text-xs uppercase tracking-wider text-muted-foreground flex items-center gap-2">
            <BookA className="w-4 h-4" />
            Etapas da Obra
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="relative border-l border-border/50 ml-3 pl-3 mt-2 space-y-1">
              {stages.map((stage) => {
                const isActive = location.pathname === `/etapa/${stage.slug}`
                const Icon = getIconByName(stage.icon_name)
                return (
                  <SidebarMenuItem key={stage.id} className="relative">
                    {/* Visual node connector */}
                    <div className="absolute -left-3 top-1/2 w-3 h-px bg-border/50" />
                    <SidebarMenuButton
                      asChild
                      isActive={isActive}
                      className={cn(
                        'rounded-md text-sm',
                        isActive && 'bg-primary/10 text-primary font-medium',
                      )}
                    >
                      <Link to={`/etapa/${stage.slug}`}>
                        <Icon
                          className={cn(
                            'w-4 h-4 shrink-0',
                            isActive ? 'text-primary' : 'text-muted-foreground',
                          )}
                        />
                        <span className="truncate">{stage.name}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                )
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  )
}
