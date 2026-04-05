import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '@/hooks/use-auth'

export function ProtectedRoute() {
  const { user, loading } = useAuth()
  const location = useLocation()

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    )
  }

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />
  }

  const hasProfessionalData = !!(user.professional_type && user.registration_number)

  // If user doesn't have data and is NOT on onboarding, redirect to onboarding
  if (!hasProfessionalData && location.pathname !== '/onboarding') {
    return <Navigate to="/onboarding" replace />
  }

  // If user HAS data and IS on onboarding, redirect to home
  if (hasProfessionalData && location.pathname === '/onboarding') {
    return <Navigate to="/" replace />
  }

  // Otherwise, render the requested protected route
  return <Outlet />
}
