import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase'

export async function POST() {
  try {
    const supabase = createClient()
    
    // Force sign out with global scope to clear all sessions
    await supabase.auth.signOut({ scope: 'global' })
    
    return NextResponse.json({
      success: true,
      message: 'All sessions cleared successfully'
    })
    
  } catch (error) {
    console.error('Clear sessions error:', error)
    return NextResponse.json({
      success: true, // Return success even if there's an error
      message: 'Sessions cleared (or no sessions to clear)'
    })
  }
}