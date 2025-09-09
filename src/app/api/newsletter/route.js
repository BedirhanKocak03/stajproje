import { NextResponse } from 'next/server'

export async function POST(request) {
  try {
    const { email } = await request.json()
    
    // Basic email validation
    if (!email || !email.includes('@')) {
      return NextResponse.json({
        success: false,
        message: 'Geçerli bir e-posta adresi girin'
      }, { status: 400 })
    }
    
    // Here you would typically save to database or send to email service
    // For now, we'll just simulate success
    console.log('Newsletter subscription:', email)
    
    return NextResponse.json({
      success: true,
      message: 'Bültene başarıyla abone oldunuz!'
    })
    
  } catch (error) {
    console.error('Newsletter subscription error:', error)
    return NextResponse.json({
      success: false,
      message: 'Bir hata oluştu. Lütfen tekrar deneyin.'
    }, { status: 500 })
  }
}