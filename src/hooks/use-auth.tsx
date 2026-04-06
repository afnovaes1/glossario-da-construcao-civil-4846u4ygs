import { createContext, useContext, useEffect, useState, ReactNode } from 'react'
import pb from '@/lib/pocketbase/client'
import { AuthModel } from 'pocketbase'

interface AuthContextType {
  user: AuthModel | null
  signInWithGoogle: () => Promise<void>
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

  const signInWithGoogle = async () => {
    try {
      const authMethods = await pb.collection('users').listAuthMethods()
      const google = authMethods.oauth2.providers.find((p: any) => p.name === 'google')
      if (google) {
        localStorage.setItem('google_provider', JSON.stringify(google))
        const redirectUrl = window.location.origin + '/auth-redirect'
        window.location.href = google.authUrl + redirectUrl
        // Prevents further execution while redirecting
        await new Promise(() => {})
      } else {
        console.error('Available providers:', authMethods.oauth2.providers)
        throw new Error('Provedor Google não está configurado no servidor.')
      }
    } catch (error) {
      console.error('Google login initiation failed:', error)
      throw error
    }
  }

  const signOut = () => {
    pb.authStore.clear()
  }

  return (
    <AuthContext.Provider value={{ user, signInWithGoogle, signOut, loading }}>
      {children}
    </AuthContext.Provider>
  )
}
