import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase'

// DELETE - Cancel a booking
export async function DELETE(request, { params }) {
  try {
    // For Next.js 15.5.2, params might be a Promise
    const resolvedParams = await Promise.resolve(params);
    const { id: bookingId } = resolvedParams;

    if (!bookingId) {
      return NextResponse.json(
        { error: 'Booking ID is required' },
        { status: 400 }
      )
    }

    const supabase = createClient()

    // Update the booking status to CANCELLED instead of deleting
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

    if (!booking) {
      return NextResponse.json(
        { error: 'Booking not found' },
        { status: 404 }
      )
    }

    return NextResponse.json({
      success: true,
      message: 'Booking cancelled successfully',
      booking
    })

  } catch (error) {
    console.error('Error in delete booking API:', error)
    return NextResponse.json(
      { error: 'Failed to cancel booking' },
      { status: 500 }
    )
  }
}