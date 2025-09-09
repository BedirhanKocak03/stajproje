import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase'

export async function GET() {
  try {
    const supabase = createClient()
    
    // Get current session
    const { data: { session }, error } = await supabase.auth.getSession()
    
    if (error) {
      return NextResponse.json({
        hasSession: false,
        error: error.message,
        user: null
      })
    }
    
    return NextResponse.json({
      hasSession: !!session,
      user: session?.user ? {
        id: session.user.id,
        email: session.user.email,
        created_at: session.user.created_at
      } : null,
      sessionExists: !!session
    })
    
  } catch (error) {
    return NextResponse.json({
      hasSession: false,
      error: error.message,
      user: null
    })
  }
}