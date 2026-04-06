import { useAuth } from '@/hooks/use-auth'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Navigate } from 'react-router-dom'
import { HardHat } from 'lucide-react'
import { useState, useEffect } from 'react'
import { toast } from 'sonner'
import pb from '@/lib/pocketbase/client'

export default function Login() {
  const { user, signInWithGoogle } = useAuth()
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    const processOAuth2Redirect = async () => {
      const params = new URLSearchParams(window.location.search)
      const code = params.get('code')
      const state = params.get('state')
      const providerStr = localStorage.getItem('google_provider')

      if (code && state && providerStr) {
        setIsLoading(true)
        try {
          const provider = JSON.parse(providerStr)
          if (state !== provider.state) {
            throw new Error('State mismatch')
          }

          await pb
            .collection('users')
            .authWithOAuth2Code(
              provider.name,
              code,
              provider.codeVerifier,
              window.location.origin + '/login',
            )

          toast.success('Login realizado com sucesso!')
        } catch (error) {
          console.error(error)
          toast.error('Erro ao finalizar o login seguro.')
        } finally {
          localStorage.removeItem('google_provider')
          window.history.replaceState({}, document.title, '/login')
          setIsLoading(false)
        }
      }
    }

    processOAuth2Redirect()
  }, [])

  if (user) {
    const needsOnboarding = !user.professional_type || !user.registration_number
    return <Navigate to={needsOnboarding ? '/onboarding' : '/'} replace />
  }

  const handleLogin = async () => {
    setIsLoading(true)
    try {
      await signInWithGoogle()
      toast.success('Login realizado com sucesso!')
      setIsLoading(false)
    } catch (error: any) {
      if (error?.isAbort) {
        setIsLoading(false)
        return
      }

      toast.error('Aviso de pop-up', {
        description: 'Iniciando login seguro via redirecionamento...',
      })

      try {
        const authMethods = await pb.collection('users').listAuthMethods()
        const google = authMethods.oauth2.providers.find((p: any) => p.name === 'google')
        if (google) {
          localStorage.setItem('google_provider', JSON.stringify(google))
          window.location.href = google.authUrl + window.location.origin + '/login'
        } else {
          setIsLoading(false)
        }
      } catch (e) {
        toast.error('Erro ao iniciar redirecionamento.')
        setIsLoading(false)
      }
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-muted/30 p-4">
      <Card className="w-full max-w-md shadow-lg border-primary/10">
        <CardHeader className="text-center space-y-4 pt-8">
          <div className="mx-auto bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center">
            <HardHat className="w-8 h-8 text-primary" />
          </div>
          <div className="space-y-2">
            <CardTitle className="text-2xl font-bold tracking-tight">
              EngHub - Glossário da Construção
            </CardTitle>
            <CardDescription className="text-base">
              Acesso exclusivo para profissionais qualificados da construção civil.
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent className="pb-8 pt-4">
          <Button
            variant="outline"
            className="w-full h-12 text-base font-medium relative overflow-hidden group hover:bg-muted/50"
            onClick={handleLogin}
            disabled={isLoading}
          >
            {isLoading ? (
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-primary mr-2" />
            ) : (
              <svg className="w-5 h-5 mr-3" viewBox="0 0 24 24">
                <path
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  fill="#4285F4"
                />
                <path
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  fill="#34A853"
                />
                <path
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  fill="#FBBC05"
                />
                <path
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  fill="#EA4335"
                />
              </svg>
            )}
            Entrar com Google
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
