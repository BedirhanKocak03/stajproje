import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase'

// POST - Create a test booking
export async function POST(request) {
  try {
    const { userId } = await request.json()

    if (!userId) {
      return NextResponse.json(
        { error: 'User ID is required' },
        { status: 400 }
      )
    }

    const supabase = createClient()

    // Check if user exists
    const { data: user, error: userError } = await supabase
      .from('profiles')
      .select('id')
      .eq('id', userId)
      .single()

    if (userError || !user) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      )
    }

    // Get a sample course
    const { data: course, error: courseError } = await supabase
      .from('courses')
      .select('id, title')
      .limit(1)
      .single()

    if (courseError || !course) {
      return NextResponse.json(
        { error: 'No courses available' },
        { status: 404 }
      )
    }

    // Create a test enrollment if it doesn't exist
    let enrollmentId;
    const { data: existingEnrollment, error: enrollmentCheckError } = await supabase
      .from('enrollments')
      .select('id')
      .eq('user_id', userId)
      .eq('course_id', course.id)
      .single()

    if (existingEnrollment) {
      enrollmentId = existingEnrollment.id
    } else {
      // Create enrollment
      const { data: newEnrollment, error: enrollmentError } = await supabase
        .from('enrollments')
        .insert({
          user_id: userId,
          course_id: course.id,
          status: 'active',
          progress: 0
        })
        .select('id')
        .single()

      if (enrollmentError) {
        console.error('Enrollment creation error:', enrollmentError)
        return NextResponse.json(
          { error: 'Failed to create enrollment', details: enrollmentError.message },
          { status: 500 }
        )
      }
      
      enrollmentId = newEnrollment.id
    }

    // Create a test booking
    const today = new Date()
    const tomorrow = new Date(today)
    tomorrow.setDate(tomorrow.getDate() + 1)
    
    const scheduledDate = tomorrow.toISOString().split('T')[0]
    
    // Create a test schedule
    const { data: schedule, error: scheduleError } = await supabase
      .from('schedules')
      .insert({
        course_id: course.id,
        user_id: userId,
        enrollment_id: enrollmentId,
        scheduled_date: scheduledDate,
        start_time: '10:00:00',
        end_time: '11:00:00',
        type: 'ONLINE',
        status: 'SCHEDULED',
        meeting_url: 'https://meet.example.com/test-meeting',
        notes: 'Test booking created for debugging purposes'
      })
      .select(`
        *,
        courses(title)
      `)
      .single()

    if (scheduleError) {
      console.error('Error creating test booking:', scheduleError)
      return NextResponse.json(
        { error: 'Failed to create test booking', details: scheduleError.message },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      message: 'Test booking created successfully',
      booking: schedule
    })

  } catch (error) {
    console.error('Error in create test booking API:', error)
    return NextResponse.json(
      { error: 'Failed to create test booking', details: error.message },
      { status: 500 }
    )
  }
}