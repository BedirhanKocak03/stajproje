import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase'

// GET - Get reviews for a specific course
export async function GET(request) {
  try {
    const url = new URL(request.url)
    const courseId = url.searchParams.get('courseId')
    const page = parseInt(url.searchParams.get('page') || '1')
    const limit = parseInt(url.searchParams.get('limit') || '10')

    if (!courseId) {
      return NextResponse.json(
        { error: 'Course ID is required' },
        { status: 400 }
      )
    }

    const supabase = createClient()
    const offset = (page - 1) * limit

    // Get reviews with user profiles
    const { data: reviews, error, count } = await supabase
      .from('reviews')
      .select(`
        *,
        profiles(first_name, last_name)
      `, { count: 'exact' })
      .eq('course_id', courseId)
      .order('created_at', { ascending: false })
      .range(offset, offset + limit - 1)

    if (error) {
      console.error('Error fetching reviews:', error)
      return NextResponse.json(
        { error: 'Failed to fetch reviews' },
        { status: 500 }
      )
    }

    // Get average rating
    const { data: avgRatingData } = await supabase
      .from('reviews')
      .select('rating')
      .eq('course_id', courseId)

    const averageRating = avgRatingData?.length > 0 
      ? avgRatingData.reduce((sum, review) => sum + review.rating, 0) / avgRatingData.length 
      : 0

    // Get rating distribution
    const ratingDistribution = {
      5: 0, 4: 0, 3: 0, 2: 0, 1: 0
    }

    avgRatingData?.forEach(review => {
      ratingDistribution[review.rating] = (ratingDistribution[review.rating] || 0) + 1
    })

    return NextResponse.json({
      reviews: reviews || [],
      pagination: {
        page,
        limit,
        total: count || 0,
        pages: Math.ceil((count || 0) / limit)
      },
      stats: {
        averageRating: Math.round(averageRating * 10) / 10,
        totalReviews: count || 0,
        ratingDistribution
      }
    })

  } catch (error) {
    console.error('Error in reviews API:', error)
    return NextResponse.json(
      { error: 'Failed to fetch reviews' },
      { status: 500 }
    )
  }
}

// POST - Create a new review
export async function POST(request) {
  try {
    const {
      courseId,
      userId,
      rating,
      comment
    } = await request.json()

    if (!courseId || !userId || !rating) {
      return NextResponse.json(
        { error: 'Course ID, User ID, and rating are required' },
        { status: 400 }
      )
    }

    if (rating < 1 || rating > 5) {
      return NextResponse.json(
        { error: 'Rating must be between 1 and 5' },
        { status: 400 }
      )
    }

    const supabase = createClient()

    // Check if user has completed the course or has an active enrollment
    const { data: enrollment } = await supabase
      .from('enrollments')
      .select('id, status')
      .eq('course_id', courseId)
      .eq('user_id', userId)
      .single()

    if (!enrollment) {
      return NextResponse.json(
        { error: 'You must be enrolled in this course to leave a review' },
        { status: 403 }
      )
    }

    // Check if user has already reviewed this course
    const { data: existingReview } = await supabase
      .from('reviews')
      .select('id')
      .eq('course_id', courseId)
      .eq('user_id', userId)
      .single()

    if (existingReview) {
      return NextResponse.json(
        { error: 'You have already reviewed this course' },
        { status: 400 }
      )
    }

    // Create the review
    const { data: review, error } = await supabase
      .from('reviews')
      .insert({
        course_id: courseId,
        user_id: userId,
        rating: rating,
        comment: comment || null
      })
      .select(`
        *,
        profiles(first_name, last_name)
      `)
      .single()

    if (error) {
      console.error('Error creating review:', error)
      return NextResponse.json(
        { error: 'Failed to create review' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      review
    })

  } catch (error) {
    console.error('Error in review creation:', error)
    return NextResponse.json(
      { error: 'Failed to create review' },
      { status: 500 }
    )
  }
}

// PUT - Update a review
export async function PUT(request) {
  try {
    const {
      reviewId,
      userId,
      rating,
      comment
    } = await request.json()

    if (!reviewId || !userId) {
      return NextResponse.json(
        { error: 'Review ID and User ID are required' },
        { status: 400 }
      )
    }

    if (rating && (rating < 1 || rating > 5)) {
      return NextResponse.json(
        { error: 'Rating must be between 1 and 5' },
        { status: 400 }
      )
    }

    const supabase = createClient()

    // Check if the review belongs to the user
    const { data: existingReview } = await supabase
      .from('reviews')
      .select('user_id')
      .eq('id', reviewId)
      .single()

    if (!existingReview || existingReview.user_id !== userId) {
      return NextResponse.json(
        { error: 'Review not found or unauthorized' },
        { status: 403 }
      )
    }

    // Update the review
    const updateData = {}
    if (rating) updateData.rating = rating
    if (comment !== undefined) updateData.comment = comment
    updateData.updated_at = new Date().toISOString()

    const { data: review, error } = await supabase
      .from('reviews')
      .update(updateData)
      .eq('id', reviewId)
      .select(`
        *,
        profiles(first_name, last_name)
      `)
      .single()

    if (error) {
      console.error('Error updating review:', error)
      return NextResponse.json(
        { error: 'Failed to update review' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      review
    })

  } catch (error) {
    console.error('Error updating review:', error)
    return NextResponse.json(
      { error: 'Failed to update review' },
      { status: 500 }
    )
  }
}

// DELETE - Delete a review
export async function DELETE(request) {
  try {
    const url = new URL(request.url)
    const reviewId = url.searchParams.get('reviewId')
    const userId = url.searchParams.get('userId')

    if (!reviewId || !userId) {
      return NextResponse.json(
        { error: 'Review ID and User ID are required' },
        { status: 400 }
      )
    }

    const supabase = createClient()

    // Check if the review belongs to the user
    const { data: existingReview } = await supabase
      .from('reviews')
      .select('user_id')
      .eq('id', reviewId)
      .single()

    if (!existingReview || existingReview.user_id !== userId) {
      return NextResponse.json(
        { error: 'Review not found or unauthorized' },
        { status: 403 }
      )
    }

    // Delete the review
    const { error } = await supabase
      .from('reviews')
      .delete()
      .eq('id', reviewId)

    if (error) {
      console.error('Error deleting review:', error)
      return NextResponse.json(
        { error: 'Failed to delete review' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      message: 'Review deleted successfully'
    })

  } catch (error) {
    console.error('Error deleting review:', error)
    return NextResponse.json(
      { error: 'Failed to delete review' },
      { status: 500 }
    )
  }
}