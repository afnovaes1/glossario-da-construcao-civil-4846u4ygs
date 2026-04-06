import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import pb from '@/lib/pocketbase/client'
import { Loader2 } from 'lucide-react'

export default function AuthRedirect() {
  const navigate = useNavigate()
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const processOAuth2Redirect = async () => {
      const params = new URLSearchParams(window.location.search)
      const code = params.get('code')
      const state = params.get('state')
      const providerStr = localStorage.getItem('google_provider')

      if (!code || !state || !providerStr) {
        setError('Parâmetros de autenticação inválidos ou ausentes.')
        setTimeout(() => navigate('/login'), 3000)
        return
      }

      try {
        const provider = JSON.parse(providerStr)
        if (state !== provider.state) {
          throw new Error('State mismatch. Possível tentativa de falsificação (CSRF).')
        }

        const redirectUrl = window.location.origin + '/auth-redirect'

        const authData = await pb
          .collection('users')
          .authWithOAuth2Code(provider.name, code, provider.codeVerifier, redirectUrl)

        let user = authData.record
        if (authData.meta) {
          const updateData: any = {}
          if (!user.name && authData.meta.name) {
            updateData.name = authData.meta.name
          }
          if (Object.keys(updateData).length > 0) {
            user = await pb.collection('users').update(user.id, updateData)
          }
        }

        toast.success('Login realizado com sucesso!')

        // Check for onboarding requirements
        const needsOnboarding = !user.professional_type || !user.registration_number
        navigate(needsOnboarding ? '/onboarding' : '/', { replace: true })
      } catch (error) {
        console.error('OAuth callback error:', error)
        setError('Erro ao finalizar o login seguro.')
        toast.error('Erro de autenticação', {
          description:
            error instanceof Error ? error.message : 'Falha ao processar o retorno do Google.',
        })
        setTimeout(() => navigate('/login'), 3000)
      } finally {
        localStorage.removeItem('google_provider')
      }
    }

    processOAuth2Redirect()
  }, [navigate])

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-muted/30 p-4 space-y-4">
      {error ? (
        <div className="text-center space-y-2">
          <p className="text-destructive font-medium">{error}</p>
          <p className="text-sm text-muted-foreground">Redirecionando de volta ao login...</p>
        </div>
      ) : (
        <div className="text-center space-y-4">
          <Loader2 className="w-12 h-12 text-primary animate-spin mx-auto" />
          <p className="text-lg font-medium">Finalizando login com o Google...</p>
          <p className="text-sm text-muted-foreground">Isso deve levar apenas um momento.</p>
        </div>
      )}
    </div>
  )
}
