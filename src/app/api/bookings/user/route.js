import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase'

// GET - Get user's bookings
export async function GET(request) {
  try {
    const url = new URL(request.url)
    const userId = url.searchParams.get('userId')
    const status = url.searchParams.get('status') // 'upcoming', 'past', 'all'

    console.log('Fetching bookings for user:', userId, 'status:', status) // Debug log

    if (!userId) {
      return NextResponse.json(
        { error: 'User ID is required' },
        { status: 400 }
      )
    }

    const supabase = createClient()
    
    // First, let's check if the user exists
    const { data: user, error: userError } = await supabase
      .from('profiles')
      .select('id')
      .eq('id', userId)
      .single()

    if (userError || !user) {
      console.error('User not found:', userError)
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      )
    }

    let query = supabase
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
        courses (
          id,
          title
        )
      `)
      .eq('user_id', userId)
      .order('scheduled_date', { ascending: true })
      .order('start_time', { ascending: true })

    // Filter by status if provided
    if (status === 'upcoming') {
      const today = new Date().toISOString().split('T')[0]
      query = query.gte('scheduled_date', today).eq('status', 'SCHEDULED')
    } else if (status === 'past') {
      const today = new Date().toISOString().split('T')[0]
      query = query.or(`lt.scheduled_date.${today},eq.status.CANCELLED,eq.status.COMPLETED`)
    }

    const { data: bookings, error } = await query

    if (error) {
      console.error('Error fetching user bookings:', error)
      return NextResponse.json(
        { error: 'Failed to fetch bookings', details: error.message },
        { status: 500 }
      )
    }

    console.log('Bookings fetched:', bookings) // Debug log

    // Ensure we always return an array, even if empty
    return NextResponse.json({ bookings: bookings || [] })

  } catch (error) {
    console.error('Error in user bookings API:', error)
    return NextResponse.json(
      { error: 'Failed to fetch user bookings', details: error.message },
      { status: 500 }
    )
  }
}

// PUT - Update booking status (cancel, reschedule)
export async function PUT(request) {
  try {
    const { bookingId, action, newDate, newStartTime, newEndTime } = await request.json()

    if (!bookingId || !action) {
      return NextResponse.json(
        { error: 'Booking ID and action are required' },
        { status: 400 }
      )
    }

    const supabase = createClient()

    if (action === 'cancel') {
      const { data: booking, error } = await supabase
        .from('schedules')
        .update({ status: 'CANCELLED' })
        .eq('id', bookingId)
        .select(`
          *,
          courses(title)
        `)
        .single()

      if (error) {
        console.error('Error cancelling booking:', error)
        return NextResponse.json(
          { error: 'Failed to cancel booking' },
          { status: 500 }
        )
      }

      return NextResponse.json({
        success: true,
        message: 'Booking cancelled successfully',
        booking
      })

    } else if (action === 'reschedule') {
      if (!newDate || !newStartTime || !newEndTime) {
        return NextResponse.json(
          { error: 'New date and time are required for rescheduling' },
          { status: 400 }
        )
      }

      // Check if new time slot is available
      const { data: existingBooking } = await supabase
        .from('schedules')
        .select('course_id')
        .eq('id', bookingId)
        .single()

      if (!existingBooking) {
        return NextResponse.json(
          { error: 'Booking not found' },
          { status: 404 }
        )
      }

      const { data: conflictingBooking } = await supabase
        .from('schedules')
        .select('id')
        .eq('course_id', existingBooking.course_id)
        .eq('scheduled_date', newDate)
        .eq('status', 'SCHEDULED')
        .neq('id', bookingId)
        .or(`and(start_time.lte.${newStartTime},end_time.gt.${newStartTime}),and(start_time.lt.${newEndTime},end_time.gte.${newEndTime}),and(start_time.gte.${newStartTime},end_time.lte.${newEndTime})`)

      if (conflictingBooking && conflictingBooking.length > 0) {
        return NextResponse.json(
          { error: 'New time slot is not available' },
          { status: 409 }
        )
      }

      const { data: booking, error } = await supabase
        .from('schedules')
        .update({
          scheduled_date: newDate,
          start_time: newStartTime,
          end_time: newEndTime,
          status: 'SCHEDULED'
        })
        .eq('id', bookingId)
        .select(`
          *,
          courses(title)
        `)
        .single()

      if (error) {
        console.error('Error rescheduling booking:', error)
        return NextResponse.json(
          { error: 'Failed to reschedule booking' },
          { status: 500 }
        )
      }

      return NextResponse.json({
        success: true,
        message: 'Booking rescheduled successfully',
        booking
      })
    }

    return NextResponse.json(
      { error: 'Invalid action' },
      { status: 400 }
    )

  } catch (error) {
    console.error('Error updating booking:', error)
    return NextResponse.json(
      { error: 'Failed to update booking' },
      { status: 500 }
    )
  }
}