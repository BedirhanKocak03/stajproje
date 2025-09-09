import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase'

export async function POST(request) {
  try {
    console.log('Test admin API called')
    const { email, password } = await request.json()
    console.log('Login attempt for:', email)
    
    const supabase = createClient()
    
    // Try to sign in
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password
    })
    
    if (error) {
      console.error('Auth error:', error)
      return NextResponse.json({
        success: false,
        error: error.message
      }, { status: 400 })
    }
    
    // Get profile
    const { data: profile, error: profileError } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', data.user.id)
      .single()
    
    if (profileError) {
      return NextResponse.json({
        success: false,
        error: 'Profile fetch error: ' + profileError.message
      }, { status: 400 })
    }
    
    return NextResponse.json({
      success: true,
      user: {
        id: data.user.id,
        email: data.user.email,
        email_confirmed_at: data.user.email_confirmed_at
      },
      profile: profile,
      session: !!data.session
    })
    
  } catch (error) {
    console.error('Test admin error:', error)
    return NextResponse.json({
      success: false,
      error: error.message,
      stack: error.stack
    }, { status: 500 })
  }
}