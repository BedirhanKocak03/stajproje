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
    
    console.log('Testing all dashboard APIs for user:', userId)

    // Test 1: Enrollments API
    let enrollmentsData = null
    try {
      const enrollmentsResponse = await fetch(`${process.env.NEXTAUTH_URL}/api/enrollments?userId=${userId}`)
      enrollmentsData = await enrollmentsResponse.json()
      console.log('Enrollments API response:', enrollmentsData)
    } catch (error) {
      console.error('Enrollments API error:', error)
    }

    // Test 2: Bookings API
    let bookingsData = null
    try {
      const bookingsResponse = await fetch(`${process.env.NEXTAUTH_URL}/api/bookings/user?userId=${userId}&status=upcoming`)
      bookingsData = await bookingsResponse.json()
      console.log('Bookings API response:', bookingsData)
    } catch (error) {
      console.error('Bookings API error:', error)
    }

    // Test 3: Dashboard API
    let dashboardData = null
    try {
      const dashboardResponse = await fetch(`${process.env.NEXTAUTH_URL}/api/dashboard/student?userId=${userId}`)
      dashboardData = await dashboardResponse.json()
      console.log('Dashboard API response:', dashboardData)
    } catch (error) {
      console.error('Dashboard API error:', error)
    }

    // Test 4: Direct Supabase query for schedules
    const today = new Date().toISOString().split('T')[0]
    const { data: directSchedules, error: schedulesError } = await supabase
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

    console.log('Direct Supabase schedules query:', { data: directSchedules, error: schedulesError })

    // Test 5: Check if user exists
    const { data: userProfile, error: profileError } = await supabase
      .from('profiles')
      .select('id, name, email, role')
      .eq('id', userId)
      .single()

    console.log('User profile:', { data: userProfile, error: profileError })

    return NextResponse.json({
      success: true,
      userId,
      apis: {
        enrollments: enrollmentsData,
        bookings: bookingsData,
        dashboard: dashboardData
      },
      directQueries: {
        schedules: {
          data: directSchedules,
          error: schedulesError?.message
        },
        profile: {
          data: userProfile,
          error: profileError?.message
        }
      }
    })

  } catch (error) {
    console.error('Error in comprehensive test API:', error)
    return NextResponse.json(
      { error: 'Failed to run comprehensive test', details: error.message },
      { status: 500 }
    )
  }
}