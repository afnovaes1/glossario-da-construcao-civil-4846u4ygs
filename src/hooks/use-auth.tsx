import { createContext, useContext, useEffect, useState, ReactNode } from 'react'
import pb from '@/lib/pocketbase/client'
import { AuthModel } from 'pocketbase'

interface AuthContextType {
  user: AuthModel | null
  signUp: (data: any) => Promise<void>
  signOut: () => void
  loading: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used within an AuthProvider')
  return context
}

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<AuthModel | null>(pb.authStore.record)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Initial fetch to ensure auth state is up-to-date if token exists
    const initAuth = async () => {
      try {
        if (pb.authStore.isValid) {
          await pb.collection('users').authRefresh()
        }
      } catch (err) {
        pb.authStore.clear()
      } finally {
        setLoading(false)
      }
    }

    initAuth()

    const unsubscribe = pb.authStore.onChange((_token, record) => {
      setUser(record)
    })

    return () => {
      unsubscribe()
    }
  }, [])

  const signUp = async (data: any) => {
    try {
      await pb.collection('users').create({
        ...data,
        passwordConfirm: data.passwordConfirm,
      })
      await pb.collection('users').authWithPassword(data.email, data.password)
    } catch (error) {
      console.error('Sign up failed:', error)
      throw error
    }
  }

  const signOut = () => {
    pb.authStore.clear()
  }

  return (
    <AuthContext.Provider value={{ user, signUp, signOut, loading }}>
      {children}
    </AuthContext.Provider>
  )
}
