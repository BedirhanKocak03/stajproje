import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase'

export async function GET(request) {
  try {
    const url = new URL(request.url)
    const userId = url.searchParams.get('userId')

    if (!userId) {
      return NextResponse.json(
        { error: 'User ID is required' },
        { status: 400 }
      )
    }

    const supabase = createClient()
    
    console.log('Testing dashboard data for user:', userId)

    // Test 1: Fetch user profile
    const { data: profile, error: profileError } = await supabase
      .from('profiles')
      .select('id, name, email')
      .eq('id', userId)
      .single()

    if (profileError) {
      console.error('Profile error:', profileError)
      return NextResponse.json(
        { error: 'Failed to fetch profile', details: profileError.message },
        { status: 500 }
      )
    }

    // Test 2: Fetch upcoming bookings
    const today = new Date().toISOString().split('T')[0]
    const { data: upcomingBookings, error: bookingsError } = await supabase
      .from('schedules')
      .select(`
        id,
        scheduled_date,
        start_time,
        end_time,
        type,
        status,
        courses (
          id,
          title
        )
      `)
      .eq('user_id', userId)
      .gte('scheduled_date', today)
      .eq('status', 'SCHEDULED')
      .order('scheduled_date', { ascending: true })
      .order('start_time', { ascending: true })

    if (bookingsError) {
      console.error('Bookings error:', bookingsError)
      return NextResponse.json(
        { error: 'Failed to fetch bookings', details: bookingsError.message },
        { status: 500 }
      )
    }

    console.log('Upcoming bookings found:', upcomingBookings)

    // Test 3: Fetch enrollments
    const { data: enrollments, error: enrollmentsError } = await supabase
      .from('enrollments')
      .select(`
        id,
        course_id,
        enrolled_at,
        courses (
          id,
          title,
          description,
          instructor_name
        )
      `)
      .eq('user_id', userId)
      .eq('payment_status', 'COMPLETED')
      .order('enrolled_at', { ascending: false })

    if (enrollmentsError) {
      console.error('Enrollments error:', enrollmentsError)
      return NextResponse.json(
        { error: 'Failed to fetch enrollments', details: enrollmentsError.message },
        { status: 500 }
      )
    }

    console.log('Enrollments found:', enrollments)

    return NextResponse.json({
      success: true,
      profile,
      upcomingBookings: upcomingBookings || [],
      enrollments: enrollments || [],
      counts: {
        upcomingBookings: upcomingBookings?.length || 0,
        enrollments: enrollments?.length || 0
      }
    })

  } catch (error) {
    console.error('Error in test dashboard API:', error)
    return NextResponse.json(
      { error: 'Failed to fetch dashboard data', details: error.message },
      { status: 500 }
    )
  }
}