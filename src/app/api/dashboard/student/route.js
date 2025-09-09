import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase'

// GET - Get dashboard statistics for a user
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

    // Get enrolled courses count
    const { count: enrolledCoursesCount } = await supabase
      .from('enrollments')
      .select('*', { count: 'exact', head: true })
      .eq('user_id', userId)
      .eq('status', 'active')

    // Get completed courses count
    const { count: completedCoursesCount } = await supabase
      .from('enrollments')
      .select('*', { count: 'exact', head: true })
      .eq('user_id', userId)
      .eq('status', 'completed')

    // Get upcoming bookings count
    const today = new Date().toISOString().split('T')[0]
    const { count: upcomingBookingsCount } = await supabase
      .from('schedules')
      .select('*', { count: 'exact', head: true })
      .eq('user_id', userId)
      .eq('status', 'SCHEDULED')
      .gte('scheduled_date', today)

    // Get recent bookings
    const { data: recentBookings } = await supabase
      .from('schedules')
      .select(`
        *,
        courses(title, instructor_name, image_url)
      `)
      .eq('user_id', userId)
      .gte('scheduled_date', today)
      .eq('status', 'SCHEDULED')
      .order('scheduled_date', { ascending: true })
      .order('start_time', { ascending: true })
      .limit(5)

    // Get enrolled courses with progress
    const { data: enrolledCourses } = await supabase
      .from('enrollments')
      .select(`
        *,
        courses(
          id,
          title,
          instructor_name,
          image_url,
          level
        )
      `)
      .eq('user_id', userId)
      .eq('status', 'active')
      .order('created_at', { ascending: false })
      .limit(6)

    // Calculate total progress
    const totalProgress = enrolledCourses?.length > 0 
      ? Math.round(enrolledCourses.reduce((sum, enrollment) => sum + enrollment.progress, 0) / enrolledCourses.length)
      : 0

    return NextResponse.json({
      stats: {
        enrolledCourses: enrolledCoursesCount || 0,
        completedCourses: completedCoursesCount || 0,
        upcomingBookings: upcomingBookingsCount || 0,
        totalProgress
      },
      recentBookings: recentBookings || [],
      enrolledCourses: enrolledCourses || []
    })

  } catch (error) {
    console.error('Error fetching dashboard data:', error)
    return NextResponse.json(
      { error: 'Failed to fetch dashboard data' },
      { status: 500 }
    )
  }
}