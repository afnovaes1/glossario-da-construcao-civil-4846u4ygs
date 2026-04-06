import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Toaster } from '@/components/ui/toaster'
import { Toaster as Sonner } from '@/components/ui/sonner'
import { TooltipProvider } from '@/components/ui/tooltip'
import Index from './pages/Index'
import NotFound from './pages/NotFound'
import Layout from './components/Layout'
import CategoryPage from './pages/CategoryPage'
import Login from './pages/Login'
import Register from './pages/Register'
import AuthRedirect from './pages/AuthRedirect'
import Onboarding from './pages/Onboarding'
import { ProtectedRoute } from './components/ProtectedRoute'
import { GlossaryProvider } from './stores/useGlossaryStore'
import { AuthProvider } from './hooks/use-auth'

const App = () => (
  <BrowserRouter future={{ v7_startTransition: false, v7_relativeSplatPath: false }}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <GlossaryProvider>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/auth-redirect" element={<AuthRedirect />} />
            <Route element={<ProtectedRoute />}>
              <Route path="/onboarding" element={<Onboarding />} />
              <Route element={<Layout />}>
                <Route path="/" element={<Index />} />
                <Route path="/etapa/:slug" element={<CategoryPage />} />
              </Route>
            </Route>
            <Route path="*" element={<NotFound />} />
          </Routes>
        </GlossaryProvider>
      </TooltipProvider>
    </AuthProvider>
  </BrowserRouter>
)

export default App
