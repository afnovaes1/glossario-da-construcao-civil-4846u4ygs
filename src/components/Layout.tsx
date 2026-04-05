import { Outlet } from 'react-router-dom'
import { SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar'
import { AppSidebar } from './AppSidebar'
import { GlobalSearch } from './GlobalSearch'
import { TermDetailSheet } from './TermDetailSheet'
import { UserMenu } from './UserMenu'

export default function Layout() {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-background text-foreground">
        <AppSidebar />
        <main className="flex-1 flex flex-col min-h-screen overflow-hidden">
          {/* Header */}
          <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b bg-background/95 px-4 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <SidebarTrigger className="shrink-0" />
            <div className="flex-1 flex justify-end md:justify-start ml-2">
              <GlobalSearch />
            </div>
            <UserMenu />
          </header>

          {/* Main Content Area */}
          <div className="flex-1 overflow-auto">
            <Outlet />
          </div>
        </main>

        {/* Global Term Detail Modal/Sheet */}
        <TermDetailSheet />
      </div>
    </SidebarProvider>
  )
}
