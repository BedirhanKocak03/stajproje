import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export async function GET() {
  try {
    console.log('Testing Supabase auth configuration...')
    
    // Test Supabase client configuration
    const config = {
      url: process.env.NEXT_PUBLIC_SUPABASE_URL,
      key: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ? 'Key is set' : 'Key is missing'
    }
    
    // Test basic connection
    const { data, error } = await supabase
      .from('profiles')
      .select('id')
      .limit(1)
    
    if (error && error.message !== 'The schema must be one of the following: public') {
      console.error('Supabase connection error:', error)
      return NextResponse.json(
        { 
          success: false, 
          error: error.message,
          config
        },
        { status: 500 }
      )
    }
    
    return NextResponse.json({
      success: true,
      message: 'Supabase connection successful',
      config
    })
    
  } catch (error) {
    console.error('Test auth error:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: error.message,
        stack: error.stack
      },
      { status: 500 }
    )
  }
}