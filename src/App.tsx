import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Toaster } from '@/components/ui/toaster'
import { Toaster as Sonner } from '@/components/ui/sonner'
import { TooltipProvider } from '@/components/ui/tooltip'
import Index from './pages/Index'
import NotFound from './pages/NotFound'
import Layout from './components/Layout'
import CategoryPage from './pages/CategoryPage'
import { GlossaryProvider } from './stores/useGlossaryStore'

const App = () => (
  <BrowserRouter future={{ v7_startTransition: false, v7_relativeSplatPath: false }}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <GlossaryProvider>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Index />} />
            <Route path="/etapa/:slug" element={<CategoryPage />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </GlossaryProvider>
    </TooltipProvider>
  </BrowserRouter>
)

export default App
