import { useState } from 'react'
import { useAuth } from '@/hooks/use-auth'
import { useNavigate } from 'react-router-dom'
import pb from '@/lib/pocketbase/client'
import { toast } from 'sonner'
import { z } from 'zod'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

const formSchema = z.object({
  professional_type: z.enum(['CREA', 'CAU'], {
    required_error: 'Selecione o tipo de registro.',
  }),
  registration_number: z.string().min(1, 'O número do registro é obrigatório.'),
})

type FormValues = z.infer<typeof formSchema>

export default function Onboarding() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [isLoading, setIsLoading] = useState(false)

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      professional_type: undefined,
      registration_number: '',
    },
  })

  const onSubmit = async (values: FormValues) => {
    if (!user) return
    setIsLoading(true)
    try {
      await pb.collection('users').update(user.id, {
        professional_type: values.professional_type,
        registration_number: values.registration_number,
      })
      await pb.collection('users').authRefresh()
      toast.success('Cadastro concluído com sucesso!')
      navigate('/')
    } catch (error) {
      toast.error('Erro ao salvar os dados. Tente novamente.')
      console.error(error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-muted/30 p-4">
      <Card className="w-full max-w-md shadow-lg border-primary/10">
        <CardHeader>
          <CardTitle className="text-2xl font-bold">Completar Cadastro</CardTitle>
          <CardDescription>
            Precisamos de algumas informações profissionais para liberar seu acesso ao glossário
            EngHub.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="professional_type"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Tipo de Registro Profissional</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Selecione CREA ou CAU" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="CREA">CREA</SelectItem>
                        <SelectItem value="CAU">CAU</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="registration_number"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Número do Registro (CREA/CAU)</FormLabel>
                    <FormControl>
                      <Input placeholder="Ex: 123456789-0" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading ? 'Salvando...' : 'Concluir Cadastro'}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  )
}
