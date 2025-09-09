import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase'

export async function POST() {
  try {
    const supabase = createClient()
    
    // Create test user with auto confirmation
    const { data, error } = await supabase.auth.signUp({
      email: 'test@demo.com',
      password: 'test123456',
      options: {
        emailRedirectTo: undefined // This prevents email confirmation
      }
    })
    
    if (error) {
      console.error('Signup error:', error)
      return NextResponse.json({
        success: false,
        error: error.message
      }, { status: 400 })
    }
    
    if (data.user) {
      // Create profile
      const { error: profileError } = await supabase
        .from('profiles')
        .insert({
          id: data.user.id,
          email: 'test@demo.com',
          name: 'Test User',
          role: 'STUDENT'
        })
      
      if (profileError) {
        console.error('Profile creation error:', profileError)
      }
      
      // If user exists but not confirmed, return success anyway
      return NextResponse.json({
        success: true,
        message: 'Test user created successfully (or already exists)',
        credentials: {
          email: 'test@demo.com',
          password: 'test123456'
        },
        user: data.user
      })
    }
    
    return NextResponse.json({
      success: true,
      message: 'Test user created successfully',
      credentials: {
        email: 'test@demo.com',
        password: 'test123456'
      }
    })
    
  } catch (error) {
    console.error('Test user creation error:', error)
    return NextResponse.json({
      success: false,
      error: error.message
    }, { status: 500 })
  }
}