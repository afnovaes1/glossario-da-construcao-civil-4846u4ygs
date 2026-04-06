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

const formSchema = z
  .object({
    professional_type: z.enum(['CREA', 'CAU'], {
      required_error: 'Selecione o tipo de registro.',
    }),
    registration_number: z.string().min(1, 'O número do registro é obrigatório.'),
  })
  .superRefine((data, ctx) => {
    if (data.professional_type === 'CREA') {
      if (!/^\d{9}-\d$/.test(data.registration_number)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: 'Formato CREA inválido. Ex: 123456789-0',
          path: ['registration_number'],
        })
      }
    } else if (data.professional_type === 'CAU') {
      if (!/^A\d{5}-\d$/.test(data.registration_number)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: 'Formato CAU inválido. Ex: A12345-6',
          path: ['registration_number'],
        })
      }
    }
  })

type FormValues = z.infer<typeof formSchema>

export default function Onboarding() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [isLoading, setIsLoading] = useState(false)

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    mode: 'onChange',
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
          <CardTitle className="text-2xl font-bold">Perfil Profissional</CardTitle>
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
                    <FormLabel>Tipo de Profissional</FormLabel>
                    <Select
                      onValueChange={(val) => {
                        field.onChange(val)
                        form.setValue('registration_number', '')
                        form.clearErrors('registration_number')
                      }}
                      defaultValue={field.value}
                    >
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
                render={({ field }) => {
                  const handleValueChange = (e: React.ChangeEvent<HTMLInputElement>) => {
                    let val = e.target.value
                    const type = form.getValues('professional_type')

                    if (type === 'CREA') {
                      const cleaned = val.replace(/\D/g, '').slice(0, 10)
                      if (cleaned.length > 9) {
                        val = cleaned.slice(0, 9) + '-' + cleaned.slice(9)
                      } else {
                        val = cleaned
                      }
                    } else if (type === 'CAU') {
                      let cleaned = val.toUpperCase().replace(/[^A0-9]/g, '')
                      if (cleaned.length > 0 && !cleaned.startsWith('A')) {
                        cleaned = 'A' + cleaned.replace(/A/g, '')
                      }
                      if (cleaned.length > 0) {
                        const firstChar = cleaned.charAt(0)
                        const restDigits = cleaned.slice(1).replace(/\D/g, '').slice(0, 6)
                        if (restDigits.length > 5) {
                          val = firstChar + restDigits.slice(0, 5) + '-' + restDigits.slice(5)
                        } else {
                          val = firstChar + restDigits
                        }
                      } else {
                        val = ''
                      }
                    }

                    field.onChange(val)
                  }

                  const type = form.watch('professional_type')

                  return (
                    <FormItem>
                      <FormLabel>Número de Registro</FormLabel>
                      <FormControl>
                        <Input
                          placeholder={type === 'CAU' ? 'Ex: A12345-6' : 'Ex: 123456789-0'}
                          {...field}
                          onChange={handleValueChange}
                          disabled={!type}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )
                }}
              />

              <Button
                type="submit"
                className="w-full"
                disabled={isLoading || !form.formState.isValid}
              >
                {isLoading ? 'Salvando...' : 'Concluir Cadastro'}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  )
}
