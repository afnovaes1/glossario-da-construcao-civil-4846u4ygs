import { useAuth } from '@/hooks/use-auth'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Link, Navigate } from 'react-router-dom'
import { HardHat } from 'lucide-react'
import { useState } from 'react'
import { toast } from 'sonner'
import pb from '@/lib/pocketbase/client'

export default function Login() {
  const { user } = useAuth()
  const [isLoading, setIsLoading] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  if (user) {
    const needsOnboarding = !user.professional_type || !user.registration_number
    return <Navigate to={needsOnboarding ? '/onboarding' : '/'} replace />
  }

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email || !password) {
      toast.error('Preencha os campos', { description: 'Email e senha são obrigatórios.' })
      return
    }
    setIsLoading(true)
    try {
      await pb.collection('users').authWithPassword(email, password)
      toast.success('Login efetuado com sucesso!')
    } catch (error) {
      toast.error('Erro no login', {
        description: 'Credenciais inválidas. Verifique seu email e senha e tente novamente.',
      })
      setIsLoading(false)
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
        <CardContent className="pb-8 pt-4 space-y-6">
          <form onSubmit={handleEmailLogin} className="space-y-4">
            <div className="space-y-2 text-left">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="seu@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={isLoading}
                required
              />
            </div>
            <div className="space-y-2 text-left">
              <Label htmlFor="password">Senha</Label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={isLoading}
                required
              />
            </div>
            <Button
              type="submit"
              className="w-full h-12 text-base font-medium"
              disabled={isLoading}
            >
              {isLoading ? (
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-primary-foreground mr-2" />
              ) : null}
              Entrar
            </Button>
          </form>

          <div className="mt-4 text-center text-sm">
            Não tem uma conta?{' '}
            <Link to="/register" className="text-primary hover:underline font-medium">
              Cadastre-se
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
