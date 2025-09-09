import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase'

// GET - Get certificates for a user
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

    // Get user's certificates with course details
    const { data: certificates, error } = await supabase
      .from('certificates')
      .select(`
        *,
        courses(
          id,
          title,
          category,
          duration_hours
        ),
        profiles(
          name,
          email
        )
      `)
      .eq('user_id', userId)
      .order('issued_at', { ascending: false })

    if (error) {
      console.error('Error fetching certificates:', error)
      return NextResponse.json(
        { error: 'Failed to fetch certificates' },
        { status: 500 }
      )
    }

    return NextResponse.json({ certificates: certificates || [] })

  } catch (error) {
    console.error('Error in certificates API:', error)
    return NextResponse.json(
      { error: 'Failed to fetch certificates' },
      { status: 500 }
    )
  }
}

// POST - Generate a new certificate
export async function POST(request) {
  try {
    const { userId, courseId } = await request.json()

    if (!userId || !courseId) {
      return NextResponse.json(
        { error: 'User ID and Course ID are required' },
        { status: 400 }
      )
    }

    const supabase = createClient()

    // Check if user has completed the course
    const { data: enrollment, error: enrollmentError } = await supabase
      .from('enrollments')
      .select('progress, status')
      .eq('user_id', userId)
      .eq('course_id', courseId)
      .single()

    if (enrollmentError || !enrollment) {
      return NextResponse.json(
        { error: 'Enrollment not found' },
        { status: 404 }
      )
    }

    if (enrollment.progress < 100 || enrollment.status !== 'completed') {
      return NextResponse.json(
        { error: 'Course must be completed to generate certificate' },
        { status: 400 }
      )
    }

    // Check if certificate already exists
    const { data: existingCertificate } = await supabase
      .from('certificates')
      .select('id, certificate_url')
      .eq('user_id', userId)
      .eq('course_id', courseId)
      .single()

    if (existingCertificate) {
      return NextResponse.json({
        success: true,
        certificate: existingCertificate,
        message: 'Certificate already exists'
      })
    }

    // Generate certificate ID
    const certificateId = `CERT-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`

    // Create certificate record
    const { data: certificate, error: certificateError } = await supabase
      .from('certificates')
      .insert({
        user_id: userId,
        course_id: courseId,
        certificate_id: certificateId,
        issued_at: new Date().toISOString()
      })
      .select(`
        *,
        courses(
          title,
          category,
          duration_hours
        ),
        profiles(
          name,
          email
        )
      `)
      .single()

    if (certificateError) {
      console.error('Error creating certificate:', certificateError)
      return NextResponse.json(
        { error: 'Failed to create certificate' },
        { status: 500 }
      )
    }

    // Send certificate notification (async, don't wait)
    sendCertificateNotification(userId, certificate.courses.title, certificateId)

    return NextResponse.json({
      success: true,
      certificate,
      message: 'Certificate generated successfully'
    })

  } catch (error) {
    console.error('Error generating certificate:', error)
    return NextResponse.json(
      { error: 'Failed to generate certificate' },
      { status: 500 }
    )
  }
}

// PUT - Update certificate status or regenerate
export async function PUT(request) {
  try {
    const { certificateId, action } = await request.json()

    if (!certificateId || !action) {
      return NextResponse.json(
        { error: 'Certificate ID and action are required' },
        { status: 400 }
      )
    }

    const supabase = createClient()

    if (action === 'regenerate') {
      // Update the certificate with new issue date
      const { data: certificate, error } = await supabase
        .from('certificates')
        .update({
          issued_at: new Date().toISOString(),
          certificate_url: null // Reset URL to regenerate
        })
        .eq('id', certificateId)
        .select(`
          *,
          courses(title, category),
          profiles(name)
        `)
        .single()

      if (error) {
        console.error('Error regenerating certificate:', error)
        return NextResponse.json(
          { error: 'Failed to regenerate certificate' },
          { status: 500 }
        )
      }

      return NextResponse.json({
        success: true,
        certificate,
        message: 'Certificate regenerated successfully'
      })
    }

    return NextResponse.json(
      { error: 'Invalid action' },
      { status: 400 }
    )

  } catch (error) {
    console.error('Error updating certificate:', error)
    return NextResponse.json(
      { error: 'Failed to update certificate' },
      { status: 500 }
    )
  }
}

// Helper function to send certificate notification
async function sendCertificateNotification(userId, courseName, certificateId) {
  try {
    await fetch(`${process.env.NEXTAUTH_URL}/api/notifications`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        type: 'certificate_generated',
        userId: userId,
        data: {
          courseName: courseName,
          certificateId: certificateId
        }
      })
    })
  } catch (error) {
    console.error('Error sending certificate notification:', error)
  }
}