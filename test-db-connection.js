const { createClient } = require('@supabase/supabase-js')

// Supabase configuration
const supabaseUrl = 'https://lklcyamikvsywnukfwli.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImxrbGN5YW1pa3ZzeXdudWtmd2xpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTY4NDY3ODMsImV4cCI6MjA3MjQyMjc4M30.BpUWmVrXgIe-PXUTWkhYgl22aocAb_aIQkPogDDuGvg'

// Create Supabase client
const supabase = createClient(supabaseUrl, supabaseAnonKey)

async function testConnection() {
  console.log('Testing Supabase connection...')
  
  try {
    // Test profiles table
    console.log('Testing profiles table...')
    const { data: profiles, error: profilesError } = await supabase
      .from('profiles')
      .select('id, email')
      .limit(5)
    
    if (profilesError) {
      console.error('Profiles error:', profilesError)
    } else {
      console.log('Profiles data:', profiles)
    }
    
    // Test schedules table
    console.log('Testing schedules table...')
    const { data: schedules, error: schedulesError } = await supabase
      .from('schedules')
      .select('id, user_id, course_id, scheduled_date, status')
      .limit(5)
    
    if (schedulesError) {
      console.error('Schedules error:', schedulesError)
    } else {
      console.log('Schedules data:', schedules)
    }
    
    // Test courses table
    console.log('Testing courses table...')
    const { data: courses, error: coursesError } = await supabase
      .from('courses')
      .select('id, title')
      .limit(5)
    
    if (coursesError) {
      console.error('Courses error:', coursesError)
    } else {
      console.log('Courses data:', courses)
    }
    
    console.log('Database connection test completed.')
  } catch (error) {
    console.error('Connection test failed:', error)
  }
}

testConnection()