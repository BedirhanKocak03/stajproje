import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase'

// GET - Get enrollments for a user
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

    // Get user's enrollments with course details
    const { data: enrollments, error } = await supabase
      .from('enrollments')
      .select(`
        *,
        courses(
          id,
          title,
          description,
          duration_hours,
          price,
          image_url,
          category
        )
      `)
      .eq('user_id', userId)
      .order('enrolled_at', { ascending: false })

    if (error) {
      console.error('Error fetching enrollments:', error)
      return NextResponse.json(
        { error: 'Failed to fetch enrollments' },
        { status: 500 }
      )
    }

    return NextResponse.json({ enrollments })

  } catch (error) {
    console.error('Error in enrollments API:', error)
    return NextResponse.json(
      { error: 'Failed to fetch enrollments' },
      { status: 500 }
    )
  }
}

// POST - Create enrollment (used after payment)
export async function POST(request) {
  try {
    const { courseId, userId } = await request.json()

    if (!courseId || !userId) {
      return NextResponse.json(
        { error: 'Course ID and User ID are required' },
        { status: 400 }
      )
    }

    const supabase = createClient()

    // Check if already enrolled
    const { data: existingEnrollment } = await supabase
      .from('enrollments')
      .select('id')
      .eq('course_id', courseId)
      .eq('user_id', userId)
      .single()

    if (existingEnrollment) {
      return NextResponse.json(
        { error: 'Already enrolled in this course' },
        { status: 400 }
      )
    }

    // Create enrollment
    const { data: enrollment, error } = await supabase
      .from('enrollments')
      .insert({
        course_id: courseId,
        user_id: userId,
        status: 'active',
        progress: 0
      })
      .select(`
        *,
        courses(
          id,
          title,
          price
        )
      `)
      .single()

    if (error) {
      console.error('Error creating enrollment:', error)
      return NextResponse.json(
        { error: 'Failed to create enrollment' },
        { status: 500 }
      )
    }

    // Send enrollment notification (async, don't wait)
    sendEnrollmentNotification(userId, enrollment.courses.title)

    return NextResponse.json({
      success: true,
      enrollment
    })

  } catch (error) {
    console.error('Error in enrollment creation:', error)
    return NextResponse.json(
      { error: 'Failed to create enrollment' },
      { status: 500 }
    )
  }
}

// Helper function to send enrollment notification
async function sendEnrollmentNotification(userId, courseName) {
  try {
    await fetch(`${process.env.NEXTAUTH_URL}/api/notifications`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        type: 'enrollment_confirmation',
        userId: userId,
        data: {
          courseName: courseName,
          enrollmentDate: new Date().toLocaleDateString('tr-TR')
        }
      })
    })
  } catch (error) {
    console.error('Error sending enrollment notification:', error)
  }
}

// PUT - Update enrollment progress
export async function PUT(request) {
  try {
    const { enrollmentId, progress } = await request.json()

    if (!enrollmentId || progress === undefined) {
      return NextResponse.json(
        { error: 'Enrollment ID and progress are required' },
        { status: 400 }
      )
    }

    const supabase = createClient()

    const { data: enrollment, error } = await supabase
      .from('enrollments')
      .update({ progress: Math.min(100, Math.max(0, progress)) })
      .eq('id', enrollmentId)
      .select(`
        *,
        courses(title)
      `)
      .single()

    if (error) {
      console.error('Error updating enrollment progress:', error)
      return NextResponse.json(
        { error: 'Failed to update progress' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      enrollment
    })

  } catch (error) {
    console.error('Error updating enrollment:', error)
    return NextResponse.json(
      { error: 'Failed to update enrollment' },
      { status: 500 }
    )
  }
}