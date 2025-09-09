const { createClient } = require('@supabase/supabase-js')

// Supabase configuration from your .env.local
const supabaseUrl = 'https://lklcyamikvsywnukfwli.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImxrbGN5YW1pa3ZzeXdudWtmd2xpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTY4NDY3ODMsImV4cCI6MjA3MjQyMjc4M30.BpUWmVrXgIe-PXUTWkhYgl22aocAb_aIQkPogDDuGvg'

// Create Supabase client
const supabase = createClient(supabaseUrl, supabaseAnonKey)

async function testAuth() {
  console.log('Testing Supabase Auth...')
  
  try {
    // Test connection to Supabase
    console.log('1. Testing basic connection...')
    const { data, error } = await supabase.from('profiles').select('id').limit(1)
    
    if (error) {
      console.log('Connection test result:', error.message)
    } else {
      console.log('Connection successful')
    }
    
    // Test auth methods
    console.log('2. Testing auth methods availability...')
    console.log('Auth methods available:', Object.keys(supabase.auth))
    
    // Test sign up (with a test user)
    console.log('3. Testing sign up...')
    const testEmail = `test-${Date.now()}@example.com`
    const testPassword = 'testpassword123'
    
    const { data: signUpData, error: signUpError } = await supabase.auth.signUp({
      email: testEmail,
      password: testPassword,
    })
    
    if (signUpError) {
      console.log('Sign up error:', signUpError.message)
    } else {
      console.log('Sign up successful:', signUpData.user?.id)
    }
    
    console.log('Auth test completed.')
  } catch (error) {
    console.error('Auth test failed:', error)
  }
}

testAuth()