import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase'

// GET - Get available time slots for a specific course and date
export async function GET(request) {
  try {
    const url = new URL(request.url)
    const courseId = url.searchParams.get('courseId')
    const date = url.searchParams.get('date')

    if (!courseId || !date) {
      return NextResponse.json(
        { error: 'Course ID and date are required' },
        { status: 400 }
      )
    }

    const supabase = createClient()

    // Get course details first
    const { data: course, error: courseError } = await supabase
      .from('courses')
      .select('*')
      .eq('id', courseId)
      .single()

    if (courseError || !course) {
      return NextResponse.json(
        { error: 'Course not found' },
        { status: 404 }
      )
    }

    // Get existing bookings for this date
    const { data: existingBookings, error: bookingsError } = await supabase
      .from('schedules')
      .select('start_time, end_time')
      .eq('course_id', courseId)
      .eq('scheduled_date', date)
      .eq('status', 'SCHEDULED')

    if (bookingsError) {
      console.error('Error fetching bookings:', bookingsError)
      return NextResponse.json(
        { error: 'Failed to fetch existing bookings' },
        { status: 500 }
      )
    }

    // Generate available time slots (9 AM to 5 PM, 2-hour sessions)
    const availableSlots = []
    const workingHours = [
      { start: '09:00', end: '11:00' },
      { start: '11:30', end: '13:30' },
      { start: '14:00', end: '16:00' },
      { start: '16:30', end: '18:30' }
    ]

    // Filter out booked slots
    const bookedTimes = existingBookings.map(booking => ({
      start: booking.start_time,
      end: booking.end_time
    }))

    workingHours.forEach(slot => {
      const isBooked = bookedTimes.some(booked => 
        (slot.start >= booked.start && slot.start < booked.end) ||
        (slot.end > booked.start && slot.end <= booked.end) ||
        (slot.start <= booked.start && slot.end >= booked.end)
      )

      if (!isBooked) {
        availableSlots.push(slot)
      }
    })

    return NextResponse.json({
      course,
      date,
      availableSlots
    })

  } catch (error) {
    console.error('Error fetching available slots:', error)
    return NextResponse.json(
      { error: 'Failed to fetch available slots' },
      { status: 500 }
    )
  }
}

// POST - Create a new booking
export async function POST(request) {
  try {
    const { courseId, userId, scheduledDate, startTime, endTime, type } = await request.json()

    if (!courseId || !userId || !scheduledDate || !startTime || !endTime || !type) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400 }
      )
    }

    const supabase = createClient()

    // Check if user is enrolled in the course
    const { data: enrollment, error: enrollmentError } = await supabase
      .from('enrollments')
      .select('id')
      .eq('course_id', courseId)
      .eq('user_id', userId)
      .single()

    if (enrollmentError || !enrollment) {
      return NextResponse.json(
        { error: 'You must be enrolled in this course to book a session' },
        { status: 400 }
      )
    }

    // Check if there's a conflicting booking
    const { data: conflictingBooking, error: conflictError } = await supabase
      .from('schedules')
      .select('id')
      .eq('course_id', courseId)
      .eq('scheduled_date', scheduledDate)
      .eq('status', 'SCHEDULED')
      .or(`and(start_time.lte.${startTime},end_time.gt.${startTime}),and(start_time.lt.${endTime},end_time.gte.${endTime}),and(start_time.gte.${startTime},end_time.lte.${endTime})`)

    if (conflictError) {
      console.error('Conflict check error:', conflictError)
      return NextResponse.json(
        { error: 'Failed to check for conflicting bookings' },
        { status: 500 }
      )
    }

    if (conflictingBooking && conflictingBooking.length > 0) {
      return NextResponse.json(
        { error: 'This time slot is already booked' },
        { status: 409 }
      )
    }

    // Create the booking
    const { data: booking, error: bookingError } = await supabase
      .from('schedules')
      .insert({
        course_id: courseId,
        user_id: userId,
        enrollment_id: enrollment.id,
        scheduled_date: scheduledDate,
        start_time: startTime,
        end_time: endTime,
        type: type,
        status: 'SCHEDULED',
        meeting_url: type === 'ONLINE' ? `https://meet.example.com/${generateMeetingId()}` : null
      })
      .select(`
        *,
        courses(title)
      `)
      .single()

    if (bookingError) {
      console.error('Booking creation error:', bookingError)
      return NextResponse.json(
        { error: 'Failed to create booking' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      message: 'Booking created successfully',
      booking
    })

  } catch (error) {
    console.error('Error in create booking API:', error)
    return NextResponse.json(
      { error: 'Failed to create booking' },
      { status: 500 }
    )
  }
}

// Helper function to generate a meeting ID
function generateMeetingId() {
  return Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15)
}

// Helper function to send booking notification
async function sendBookingNotification(userId, courseName, bookingDate, bookingTime) {
  try {
    await fetch(`${process.env.NEXTAUTH_URL}/api/notifications`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        type: 'booking_confirmation',
        userId: userId,
        data: {
          courseName: courseName,
          bookingDate: new Date(bookingDate).toLocaleDateString('tr-TR'),
          bookingTime: bookingTime
        }
      })
    })
  } catch (error) {
    console.error('Error sending booking notification:', error)
  }
}