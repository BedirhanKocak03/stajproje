import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase'

// GET - Diagnose bookings issues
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
    
    console.log('Diagnosing bookings for user:', userId)

    // Check if user exists
    const { data: user, error: userError } = await supabase
      .from('profiles')
      .select('id, email, name')
      .eq('id', userId)
      .single()

    if (userError || !user) {
      console.error('User not found:', userError)
      return NextResponse.json(
        { error: 'User not found', userError: userError?.message },
        { status: 404 }
      )
    }

    console.log('User found:', user)

    // Count total schedules for user
    const { count: totalCount, error: countError } = await supabase
      .from('schedules')
      .select('*', { count: 'exact', head: true })
      .eq('user_id', userId)

    console.log('Total schedules count:', totalCount, 'Error:', countError)

    // Get all schedules for user with full details
    const { data: allSchedules, error: schedulesError } = await supabase
      .from('schedules')
      .select(`
        id,
        scheduled_date,
        start_time,
        end_time,
        type,
        status,
        notes,
        meeting_url,
        course_id,
        courses (
          id,
          title
        )
      `)
      .eq('user_id', userId)
      .order('scheduled_date', { ascending: true })
      .order('start_time', { ascending: true })

    if (schedulesError) {
      console.error('Error fetching schedules:', schedulesError)
      return NextResponse.json(
        { error: 'Failed to fetch schedules', schedulesError: schedulesError.message },
        { status: 500 }
      )
    }

    console.log('All schedules:', allSchedules)

    // Count upcoming schedules
    const today = new Date().toISOString().split('T')[0]
    const { count: upcomingCount, error: upcomingError } = await supabase
      .from('schedules')
      .select('*', { count: 'exact', head: true })
      .eq('user_id', userId)
      .eq('status', 'SCHEDULED')
      .gte('scheduled_date', today)

    console.log('Upcoming schedules count:', upcomingCount, 'Error:', upcomingError)

    // Count past schedules
    const { count: pastCount, error: pastError } = await supabase
      .from('schedules')
      .select('*', { count: 'exact', head: true })
      .eq('user_id', userId)
      .or(`lt.scheduled_date.${today},eq.status.CANCELLED,eq.status.COMPLETED`)

    console.log('Past schedules count:', pastCount, 'Error:', pastError)

    return NextResponse.json({
      success: true,
      user,
      totalCount: totalCount || 0,
      upcomingCount: upcomingCount || 0,
      pastCount: pastCount || 0,
      allSchedules: allSchedules || []
    })

  } catch (error) {
    console.error('Error in diagnose bookings API:', error)
    return NextResponse.json(
      { error: 'Failed to diagnose bookings', details: error.message },
      { status: 500 }
    )
  }
}