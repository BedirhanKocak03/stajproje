import { createClient } from '@/lib/supabase'

// Utility to completely clear all authentication state
export async function forceLogout() {
  try {
    const supabase = createClient()
    
    // Sign out with global scope
    await supabase.auth.signOut({ scope: 'global' })
    
    // Clear all possible localStorage keys
    if (typeof window !== 'undefined') {
      const keys = Object.keys(localStorage)
      keys.forEach(key => {
        if (key.includes('supabase') || key.includes('auth') || key.includes('sb-')) {
          localStorage.removeItem(key)
        }
      })
      
      // Clear session storage
      sessionStorage.clear()
      
      // Clear any cookies
      document.cookie.split(";").forEach(cookie => {
        const eqPos = cookie.indexOf("=")
        const name = eqPos > -1 ? cookie.substr(0, eqPos) : cookie
        if (name.includes('supabase') || name.includes('auth')) {
          document.cookie = name + "=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/"
        }
      })
    }
    
    console.log('🧹 Complete logout and cleanup performed')
    return true
  } catch (error) {
    console.error('Error during force logout:', error)
    return false
  }
}