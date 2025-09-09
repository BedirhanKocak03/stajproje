import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge"
import { supabase } from './supabase'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat('tr-TR', {
    style: 'currency',
    currency: 'TRY',
  }).format(price)
}

export function formatDate(date: string | Date): string {
  return new Intl.DateTimeFormat('tr-TR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(new Date(date))
}

export function formatTime(time: string): string {
  return new Intl.DateTimeFormat('tr-TR', {
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(`2000-01-01T${time}`))
}

// Enhanced error handling for refresh token issues
export async function handleAuthError(error: any): Promise<boolean> {
  console.log('🔍 Handling auth error:', error?.message)
  
  // Check if it's a refresh token error
  if (
    error?.message?.includes('refresh') ||
    error?.message?.includes('token') ||
    error?.message?.includes('Invalid Refresh Token') ||
    error?.message?.includes('Refresh Token Not Found')
  ) {
    console.log('🔄 Refresh token error detected, clearing auth state')
    
    try {
      // Clear Supabase session
      await supabase.auth.signOut({ scope: 'global' })
    } catch (signOutError) {
      console.log('Sign out during error handling failed (expected):', signOutError)
    }
    
    // Clear all browser storage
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
      
      // Force page reload to clear any cached state
      setTimeout(() => {
        window.location.replace('/')
      }, 1000)
    }
    
    return true // Indicates this was a handled refresh token error
  }
  
  return false // Not a refresh token error
}

// Global error handler for unhandled promise rejections
if (typeof window !== 'undefined') {
  window.addEventListener('unhandledrejection', (event) => {
    if (event.reason?.message?.includes('refresh') || event.reason?.message?.includes('token')) {
      console.log('🔄 Unhandled refresh token error caught')
      handleAuthError(event.reason)
      event.preventDefault() // Prevent the error from being logged
    }
  })
}
