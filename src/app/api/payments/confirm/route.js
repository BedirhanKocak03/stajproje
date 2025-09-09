import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase'

export async function POST(request) {
  try {
    const { 
      courseId, 
      userId, 
      paymentIntentId, 
      amount,
      paymentMethod = 'stripe'
    } = await request.json()

    if (!courseId || !userId || !paymentIntentId || !amount) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400 }
      )
    }

    const supabase = createClient()

    // Check if enrollment already exists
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

    // Create enrollment record
    const { data: enrollment, error: enrollmentError } = await supabase
      .from('enrollments')
      .insert({
        course_id: courseId,
        user_id: userId,
        status: 'active',
        progress: 0
      })
      .select()
      .single()

    if (enrollmentError) {
      console.error('Enrollment creation error:', enrollmentError)
      return NextResponse.json(
        { error: 'Failed to create enrollment' },
        { status: 500 }
      )
    }

    // Create payment record
    const { data: payment, error: paymentError } = await supabase
      .from('payments')
      .insert({
        user_id: userId,
        course_id: courseId,
        amount: amount,
        payment_method: paymentMethod,
        payment_intent_id: paymentIntentId,
        status: 'completed'
      })
      .select()
      .single()

    if (paymentError) {
      console.error('Payment record creation error:', paymentError)
      // Rollback enrollment if payment record fails
      await supabase
        .from('enrollments')
        .delete()
        .eq('id', enrollment.id)
      
      return NextResponse.json(
        { error: 'Failed to record payment' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      enrollment: enrollment,
      payment: payment
    })

  } catch (error) {
    console.error('Payment confirmation error:', error)
    return NextResponse.json(
      { error: 'Payment confirmation failed' },
      { status: 500 }
    )
  }
}