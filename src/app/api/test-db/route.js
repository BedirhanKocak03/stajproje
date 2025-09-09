import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase'

// GET - Test database connection and data
export async function GET(request) {
  try {
    const supabase = createClient()
    
    // Test 1: Check if we can access the profiles table
    const { data: profiles, error: profilesError } = await supabase
      .from('profiles')
      .select('id, email')
      .limit(5)

    if (profilesError) {
      console.error('Profiles table error:', profilesError)
      return NextResponse.json(
        { error: 'Failed to access profiles table', details: profilesError.message },
        { status: 500 }
      )
    }

    // Test 2: Check if we can access the schedules table
    const { data: schedules, error: schedulesError } = await supabase
      .from('schedules')
      .select('id, user_id, course_id, scheduled_date, status')
      .limit(5)

    if (schedulesError) {
      console.error('Schedules table error:', schedulesError)
      return NextResponse.json(
        { error: 'Failed to access schedules table', details: schedulesError.message },
        { status: 500 }
      )
    }

    // Test 3: Check if we can access the courses table
    const { data: courses, error: coursesError } = await supabase
      .from('courses')
      .select('id, title')
      .limit(5)

    if (coursesError) {
      console.error('Courses table error:', coursesError)
      return NextResponse.json(
        { error: 'Failed to access courses table', details: coursesError.message },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      profiles: profiles || [],
      schedules: schedules || [],
      courses: courses || []
    })

  } catch (error) {
    console.error('Database test error:', error)
    return NextResponse.json(
      { error: 'Database test failed', details: error.message },
      { status: 500 }
    )
  }
}