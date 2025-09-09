import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export async function GET() {
  try {
    // Test RLS by trying to access schedules as anonymous user
    console.log('Testing RLS policies...')
    
    // Try to fetch schedules without authentication
    const { data, error, count } = await supabase
      .from('schedules')
      .select('id, user_id, course_id, scheduled_date, status', { count: 'exact' })
      .limit(5)

    console.log('RLS test result:', { data, error, count })
    
    // Also check profiles table
    const { data: profiles, error: profilesError, count: profilesCount } = await supabase
      .from('profiles')
      .select('id, email, name, role', { count: 'exact' })
      .limit(5)

    console.log('Profiles test result:', { profiles, profilesError, profilesCount })
    
    // Check courses table
    const { data: courses, error: coursesError, count: coursesCount } = await supabase
      .from('courses')
      .select('id, title, price, category', { count: 'exact' })
      .limit(5)

    console.log('Courses test result:', { courses, coursesError, coursesCount })

    return NextResponse.json({
      schedules: {
        success: !error,
        count: count,
        error: error?.message,
        data: data
      },
      profiles: {
        success: !profilesError,
        count: profilesCount,
        error: profilesError?.message,
        data: profiles
      },
      courses: {
        success: !coursesError,
        count: coursesCount,
        error: coursesError?.message,
        data: courses
      }
    })

  } catch (error) {
    console.error('RLS test error:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: error.message
      },
      { status: 500 }
    )
  }
}