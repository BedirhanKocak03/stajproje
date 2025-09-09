import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url)
    const category = searchParams.get('category')
    const limit = searchParams.get('limit')
    const page = searchParams.get('page') || '1'

    let query = supabase
      .from('courses')
      .select(`
        id,
        title,
        description,
        price,
        category,
        is_online,
        duration_hours,
        max_students,
        image_url,
        created_at,
        updated_at
      `)

    if (category && category !== 'all') {
      query = query.eq('category', category)
    }

    if (limit) {
      query = query.limit(parseInt(limit))
    } else {
      const pageSize = 12
      const from = (parseInt(page) - 1) * pageSize
      const to = from + pageSize - 1
      query = query.range(from, to)
    }

    query = query.order('created_at', { ascending: false })

    const { data, error, count } = await query

    if (error) {
      console.error('Supabase error:', error)
      throw error
    }

    console.log('Fetched courses:', data?.length || 0)

    // Return courses with placeholder ratings
    const coursesWithRating = (data || []).map(course => ({
      ...course,
      averageRating: 4.8, // Placeholder rating
      reviewCount: Math.floor(Math.random() * 50) + 5 // Random review count
    }))

    return NextResponse.json({
      courses: coursesWithRating,
      total: count || data?.length || 0,
      page: parseInt(page)
    })
  } catch (error) {
    console.error('Error fetching courses:', error)
    return NextResponse.json(
      { error: 'Failed to fetch courses', details: error.message },
      { status: 500 }
    )
  }
}

export async function POST(request) {
  try {
    const body = await request.json()
    const {
      title,
      description,
      price,
      category,
      is_online,
      duration_hours,
      max_students,
      image_url,
      created_by
    } = body

    const { data, error } = await supabase
      .from('courses')
      .insert({
        title,
        description,
        price,
        category,
        is_online,
        duration_hours,
        max_students,
        image_url,
        created_by
      })
      .select()
      .single()

    if (error) throw error

    return NextResponse.json(data, { status: 201 })
  } catch (error) {
    console.error('Error creating course:', error)
    return NextResponse.json(
      { error: 'Failed to create course' },
      { status: 500 }
    )
  }
}