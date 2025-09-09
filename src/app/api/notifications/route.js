import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase'
import { emailService } from '@/lib/email'

export async function POST(request) {
  try {
    const { type, userId, data } = await request.json()

    if (!type || !userId || !data) {
      return NextResponse.json(
        { error: 'Type, userId, and data are required' },
        { status: 400 }
      )
    }

    const supabase = createClient()

    // Get user profile
    const { data: profile, error: profileError } = await supabase
      .from('profiles')
      .select('email, first_name, last_name')
      .eq('id', userId)
      .single()

    if (profileError || !profile) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      )
    }

    const userName = `${profile.first_name} ${profile.last_name}`.trim()
    let emailResult

    // Send appropriate email based on type
    switch (type) {
      case 'welcome':
        emailResult = await emailService.sendWelcomeEmail(profile.email, userName)
        break

      case 'enrollment_confirmation':
        emailResult = await emailService.sendEnrollmentConfirmation(
          profile.email,
          userName,
          data.courseName,
          data.enrollmentDate
        )
        break

      case 'booking_confirmation':
        emailResult = await emailService.sendBookingConfirmation(
          profile.email,
          userName,
          data.courseName,
          data.bookingDate,
          data.bookingTime
        )
        break

      case 'certificate_generated':
        emailResult = await emailService.sendCertificateNotification(
          profile.email,
          userName,
          data.courseName,
          data.certificateId
        )
        break

      default:
        return NextResponse.json(
          { error: 'Invalid notification type' },
          { status: 400 }
        )
    }

    // Store notification in database
    const { data: notification, error: notificationError } = await supabase
      .from('notifications')
      .insert({
        user_id: userId,
        type: type,
        title: getNotificationTitle(type),
        message: getNotificationMessage(type, data),
        is_read: false
      })
      .select()
      .single()

    if (notificationError) {
      console.error('Error creating notification:', notificationError)
    }

    return NextResponse.json({
      success: true,
      email: emailResult,
      notification: notification || null
    })

  } catch (error) {
    console.error('Error sending notification:', error)
    return NextResponse.json(
      { error: 'Failed to send notification' },
      { status: 500 }
    )
  }
}

function getNotificationTitle(type) {
  const titles = {
    welcome: 'Hoş Geldiniz!',
    enrollment_confirmation: 'Kurs Kaydı Onaylandı',
    booking_confirmation: 'Rezervasyon Onaylandı',
    certificate_generated: 'Sertifikanız Hazır!'
  }
  return titles[type] || 'Bildirim'
}

function getNotificationMessage(type, data) {
  const messages = {
    welcome: 'Pastacılık Kurs Platformuna hoş geldiniz!',
    enrollment_confirmation: `${data.courseName} kursuna başarıyla kaydoldunuz.`,
    booking_confirmation: `${data.courseName} kursu için ${data.bookingDate} tarihinde rezervasyonunuz onaylandı.`,
    certificate_generated: `${data.courseName} kursu için sertifikanız hazır.`
  }
  return messages[type] || 'Yeni bildirim'
}