import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url)
    const userId = searchParams.get('userId')
    
    if (!userId) {
      // If no user ID provided, let's check if there are any schedules at all
      const { count, error: countError } = await supabase
        .from('schedules')
        .select('*', { count: 'exact', head: true })

      if (countError) {
        console.error('Count error:', countError)
        return NextResponse.json(
          { 
            success: false, 
            error: 'Failed to count schedules',
            details: countError.message
          },
          { status: 500 }
        )
      }

      // Get a few sample schedules
      const { data: samples, error: sampleError } = await supabase
        .from('schedules')
        .select('id, user_id, course_id, scheduled_date, status')
        .limit(5)

      if (sampleError) {
        console.error('Sample error:', sampleError)
        return NextResponse.json(
          { 
            success: false, 
            error: 'Failed to fetch sample schedules',
            details: sampleError.message
          },
          { status: 500 }
        )
      }

      return NextResponse.json({
        success: true,
        message: 'No user ID provided, showing database info',
        totalSchedules: count,
        sampleSchedules: samples
      })
    }

    console.log('Fetching schedules for user:', userId)
    
    const { data, error, count } = await supabase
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
      `, { count: 'exact' })
      .eq('user_id', userId)
      .order('scheduled_date', { ascending: true })
      .order('start_time', { ascending: true })
      .limit(20)

    if (error) {
      console.error('Supabase error:', error)
      return NextResponse.json(
        { 
          success: false, 
          error: error.message,
          code: error.code,
          details: error.details,
          hint: error.hint
        },
        { status: 500 }
      )
    }

    console.log(`Found ${count} schedules for user ${userId}`)
    
    return NextResponse.json({
      success: true,
      count: count,
      userId: userId,
      data: data
    })

  } catch (error) {
    console.error('Unexpected error:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: error.message,
        stack: error.stack
      },
      { status: 500 }
    )
  }
}