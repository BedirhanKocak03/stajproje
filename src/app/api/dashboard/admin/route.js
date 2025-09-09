import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase'

// GET - Get admin dashboard statistics
export async function GET(request) {
  try {
    const supabase = createClient()

    // Get total users count
    const { count: totalUsers } = await supabase
      .from('profiles')
      .select('*', { count: 'exact', head: true })

    // Get total courses count
    const { count: totalCourses } = await supabase
      .from('courses')
      .select('*', { count: 'exact', head: true })

    // Get total bookings count
    const { count: totalBookings } = await supabase
      .from('schedules')
      .select('*', { count: 'exact', head: true })

    // Get total revenue (sum of all payments)
    const { data: payments } = await supabase
      .from('payments')
      .select('amount')
      .eq('status', 'completed')

    const totalRevenue = payments?.reduce((sum, payment) => sum + parseFloat(payment.amount || 0), 0) || 0

    // Get recent courses
    const { data: recentCourses } = await supabase
      .from('courses')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(10)

    // Get recent users
    const { data: recentUsers } = await supabase
      .from('profiles')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(10)

    // Get recent bookings with course and user details
    const { data: recentBookings } = await supabase
      .from('schedules')
      .select(`
        *,
        courses(title),
        profiles(name, email)
      `)
      .order('created_at', { ascending: false })
      .limit(10)

    return NextResponse.json({
      stats: {
        totalUsers: totalUsers || 0,
        totalCourses: totalCourses || 0,
        totalBookings: totalBookings || 0,
        totalRevenue: totalRevenue
      },
      recentCourses: recentCourses || [],
      recentUsers: recentUsers || [],
      recentBookings: recentBookings || []
    })

  } catch (error) {
    console.error('Error fetching admin dashboard data:', error)
    return NextResponse.json(
      { error: 'Failed to fetch admin dashboard data' },
      { status: 500 }
    )
  }
}