'use client'

import { createContext, useContext, useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import type { User } from '@supabase/supabase-js'
import type { Database } from '@/lib/supabase'

// Helper function to send welcome notification
async function sendWelcomeNotification(userId: string) {
  try {
    await fetch(`${process.env.NEXT_PUBLIC_APP_URL || window.location.origin}/api/notifications`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        type: 'welcome',
        userId: userId,
        data: {}
      })
    })
  } catch (error) {
    console.error('Error sending welcome notification:', error)
  }
}

type Profile = Database['public']['Tables']['profiles']['Row']

interface AuthContextType {
  user: User | null
  profile: Profile | null
  loading: boolean
  signUp: (email: string, password: string, name: string) => Promise<any>
  signIn: (email: string, password: string) => Promise<any>
  signOut: () => Promise<void>
  updateProfile: (updates: Partial<Profile>) => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [profile, setProfile] = useState<Profile | null>(null)
  const [loading, setLoading] = useState(true) // Start as loading to prevent hydration mismatch
  const [isInitialized, setIsInitialized] = useState(false)

  useEffect(() => {
    // Enhanced auth initialization with refresh token error handling
    const initializeAuth = async () => {
      try {
        console.log('🔄 Initializing auth with refresh token error handling...')
        
        // Try to get current session first
        const { data: { session }, error: sessionError } = await supabase.auth.getSession()
        
        if (sessionError) {
          console.log('❌ Session error detected:', sessionError.message)
          // Clear invalid session
          await clearAuthState()
        } else if (session?.user) {
          console.log('✅ Valid session found')
          setUser(session.user)
          await fetchProfile(session.user.id)
        } else {
          console.log('ℹ️ No valid session found')
          await clearAuthState()
        }
        
        setIsInitialized(true)
        console.log('✅ Auth initialization completed')
      } catch (error) {
        console.log('⚠️ Auth initialization error, clearing state:', error)
        await clearAuthState()
        setIsInitialized(true)
      }
    }
    
    // Function to clear all auth state and storage
    const clearAuthState = async () => {
      try {
        // Clear Supabase session
        await supabase.auth.signOut({ scope: 'global' })
      } catch (error) {
        console.log('Sign out during clear state failed (expected):', error)
      }
      
      // Clear all possible browser storage keys
      if (typeof window !== 'undefined') {
        const keys = [
          'supabase.auth.token',
          'sb-auth-token',
          `sb-${process.env.NEXT_PUBLIC_SUPABASE_URL?.split('//')[1]?.split('.')[0]}-auth-token`
        ]
        
        keys.forEach(key => {
          localStorage.removeItem(key)
          sessionStorage.removeItem(key)
        })
        
        // Clear all localStorage keys that start with 'sb-'
        Object.keys(localStorage).forEach(key => {
          if (key.startsWith('sb-')) {
            localStorage.removeItem(key)
          }
        })
      }
      
      // Reset state
      setUser(null)
      setProfile(null)
      setLoading(false)
    }
    
    initializeAuth()

    // Enhanced auth state listener with refresh token error handling
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (event, session) => {
      console.log('🔐 Auth state change:', event, 'User:', session?.user?.email)
      
      try {
        if (event === 'SIGNED_IN' && session?.user) {
          console.log('✅ Sign in successful')
          setUser(session.user)
          await fetchProfile(session.user.id)
        } else if (event === 'SIGNED_OUT') {
          console.log('✅ Sign out detected')
          setUser(null)
          setProfile(null)
          setLoading(false)
        } else if (event === 'TOKEN_REFRESHED' && session?.user) {
          console.log('🔄 Token refreshed successfully')
          setUser(session.user)
          // Don't refetch profile on token refresh, just update user
        } else if (event === 'USER_UPDATED' && session?.user) {
          console.log('👤 User updated')
          setUser(session.user)
        }
      } catch (error) {
        console.error('❌ Auth state change error:', error)
        const errorMessage = error instanceof Error ? error.message : String(error)
        if (errorMessage?.includes('refresh') || errorMessage?.includes('token')) {
          console.log('🔄 Refresh token error, clearing auth state')
          await clearAuthState()
        }
      }
    })

    return () => subscription.unsubscribe()
  }, [])

  const fetchProfile = async (userId: string) => {
    try {
      console.log('Fetching profile for user:', userId)
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .single()

      if (error) {
        console.error('Profile fetch error:', error)
        // If there's an RLS error or profile doesn't exist, create a basic profile
        if (error.code === '42P17' || error.code === 'PGRST116') {
          console.log('Profile not found or RLS issue, user needs to complete profile')
          setProfile(null)
        } else {
          throw error
        }
      } else {
        console.log('Profile fetched successfully:', data)
        setProfile(data)
      }
    } catch (error) {
      console.error('Error fetching profile:', error)
      setProfile(null)
    } finally {
      setLoading(false)
    }
  }

  const signUp = async (email: string, password: string, name: string) => {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
    })

    if (!error && data.user) {
      // Create profile with error handling
      try {
        const { error: profileError } = await supabase
          .from('profiles')
          .insert({
            id: data.user.id,
            email,
            name,
            role: 'STUDENT',
          })

        if (profileError) {
          console.error('Profile creation error:', profileError)
          // Don't throw error here, profile can be created later
        } else {
          // Send welcome notification (async, don't wait)
          sendWelcomeNotification(data.user.id)
        }
      } catch (profileError) {
        console.error('Error creating profile:', profileError)
        // Profile creation failure shouldn't prevent signup
      }
    }

    return { data, error }
  }

  const signIn = async (email: string, password: string) => {
    console.log('🔑 Manual sign in attempt for:', email)
    setLoading(true)
    
    try {
      const result = await supabase.auth.signInWithPassword({ email, password })
      
      if (result.error) {
        console.error('❌ Sign in failed:', result.error.message)
        setLoading(false)
        return result
      } else {
        console.log('✅ Sign in successful')
        // The onAuthStateChange will handle setting user and profile
        setLoading(false)
        return result
      }
    } catch (error) {
      console.error('❌ Sign in error:', error)
      setLoading(false)
      throw error
    }
  }

  const signOut = async () => {
    try {
      console.log('AuthContext: Starting sign out...')
      // Sign out from Supabase with local scope to clear current session
      const { error } = await supabase.auth.signOut({ scope: 'local' })
      
      if (error) {
        console.error('AuthContext: Supabase sign out error:', error)
        // Even if there's an error, clear local state to ensure UI consistency
        setUser(null)
        setProfile(null)
        setLoading(false)
        // Don't throw the error to prevent breaking the UI
        return
      }
      
      console.log('AuthContext: Sign out successful')
      // Clear local state immediately
      setUser(null)
      setProfile(null)
      setLoading(false)
    } catch (error) {
      console.error('AuthContext: Unexpected sign out error:', error)
      // Even if there's an unexpected error, clear local state to ensure UI consistency
      setUser(null)
      setProfile(null)
      setLoading(false)
      // Don't throw the error to prevent breaking the UI
    }
  }

  const updateProfile = async (updates: Partial<Profile>) => {
    if (!user) return

    const { error } = await supabase
      .from('profiles')
      .update(updates)
      .eq('id', user.id)

    if (error) throw error

    setProfile(prev => prev ? { ...prev, ...updates } : null)
  }

  const value = {
    user,
    profile,
    loading,
    signUp,
    signIn,
    signOut,
    updateProfile,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}