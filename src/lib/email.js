import nodemailer from 'nodemailer'

// Create reusable transporter object using SMTP transport
const transporter = nodemailer.createTransporter({
  host: process.env.EMAIL_HOST || 'smtp.gmail.com',
  port: parseInt(process.env.EMAIL_PORT || '587'),
  secure: false, // true for 465, false for other ports
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
})

// Email templates
const templates = {
  welcome: (userName) => ({
    subject: 'Pastacılık Kurs Platformuna Hoş Geldiniz! 🎂',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
        <div style="background: linear-gradient(135deg, #ec4899 0%, #f59e0b 100%); padding: 30px; text-align: center; border-radius: 10px 10px 0 0;">
          <h1 style="color: white; margin: 0; font-size: 28px;">Hoş Geldiniz! 🎉</h1>
        </div>
        <div style="background: #f8f9fa; padding: 30px; border-radius: 0 0 10px 10px;">
          <h2 style="color: #374151; margin-bottom: 20px;">Merhaba ${userName}!</h2>
          <p style="color: #6b7280; line-height: 1.6; margin-bottom: 20px;">
            Pastacılık Kurs Platformuna hoş geldiniz! Profesyonel pastacılık becerilerinizi geliştirmek için doğru yerdesiniz.
          </p>
          <div style="background: white; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h3 style="color: #374151; margin-bottom: 15px;">Platform Özelliklerimiz:</h3>
            <ul style="color: #6b7280; line-height: 1.8;">
              <li>✨ Uzman eğitmenlerden profesyonel dersler</li>
              <li>📅 Esnek rezervasyon sistemi</li>
              <li>🏆 Sertifikalı eğitim programları</li>
              <li>💳 Güvenli ödeme sistemi</li>
              <li>📱 Kullanıcı dostu arayüz</li>
            </ul>
          </div>
          <div style="text-align: center; margin: 30px 0;">
            <a href="${process.env.NEXTAUTH_URL}/courses" 
               style="background: linear-gradient(135deg, #ec4899 0%, #f59e0b 100%); 
                      color: white; 
                      padding: 15px 30px; 
                      text-decoration: none; 
                      border-radius: 8px; 
                      font-weight: bold;
                      display: inline-block;">
              Kursları Keşfet
            </a>
          </div>
          <p style="color: #9ca3af; font-size: 14px; text-align: center; margin-top: 30px;">
            Bu email otomatik olarak gönderilmiştir. Lütfen yanıtlamayın.
          </p>
        </div>
      </div>
    `
  }),

  enrollmentConfirmation: (userName, courseName, enrollmentDate) => ({
    subject: `Kurs Kaydınız Onaylandı: ${courseName} 🎓`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
        <div style="background: linear-gradient(135deg, #10b981 0%, #059669 100%); padding: 30px; text-align: center; border-radius: 10px 10px 0 0;">
          <h1 style="color: white; margin: 0; font-size: 28px;">Kayıt Onaylandı! ✅</h1>
        </div>
        <div style="background: #f8f9fa; padding: 30px; border-radius: 0 0 10px 10px;">
          <h2 style="color: #374151; margin-bottom: 20px;">Tebrikler ${userName}!</h2>
          <p style="color: #6b7280; line-height: 1.6; margin-bottom: 20px;">
            <strong>${courseName}</strong> kursuna başarıyla kaydoldunuz.
          </p>
          <div style="background: white; padding: 20px; border-radius: 8px; border-left: 4px solid #10b981;">
            <h3 style="color: #374151; margin-bottom: 10px;">Kayıt Detayları:</h3>
            <p style="margin: 5px 0; color: #6b7280;"><strong>Kurs:</strong> ${courseName}</p>
            <p style="margin: 5px 0; color: #6b7280;"><strong>Kayıt Tarihi:</strong> ${enrollmentDate}</p>
            <p style="margin: 5px 0; color: #6b7280;"><strong>Durum:</strong> Aktif</p>
          </div>
          <div style="text-align: center; margin: 30px 0;">
            <a href="${process.env.NEXTAUTH_URL}/dashboard" 
               style="background: linear-gradient(135deg, #10b981 0%, #059669 100%); 
                      color: white; 
                      padding: 15px 30px; 
                      text-decoration: none; 
                      border-radius: 8px; 
                      font-weight: bold;
                      display: inline-block;">
              Panelime Git
            </a>
          </div>
        </div>
      </div>
    `
  }),

  bookingConfirmation: (userName, courseName, bookingDate, bookingTime) => ({
    subject: `Rezervasyon Onayı: ${courseName} - ${bookingDate} 📅`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
        <div style="background: linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%); padding: 30px; text-align: center; border-radius: 10px 10px 0 0;">
          <h1 style="color: white; margin: 0; font-size: 28px;">Rezervasyon Onayı 📅</h1>
        </div>
        <div style="background: #f8f9fa; padding: 30px; border-radius: 0 0 10px 10px;">
          <h2 style="color: #374151; margin-bottom: 20px;">Merhaba ${userName}!</h2>
          <p style="color: #6b7280; line-height: 1.6; margin-bottom: 20px;">
            Rezervasyonunuz başarıyla onaylandı. Aşağıdaki detayları not alın:
          </p>
          <div style="background: white; padding: 20px; border-radius: 8px; border-left: 4px solid #3b82f6;">
            <h3 style="color: #374151; margin-bottom: 15px;">Rezervasyon Detayları:</h3>
            <p style="margin: 8px 0; color: #6b7280;"><strong>Kurs:</strong> ${courseName}</p>
            <p style="margin: 8px 0; color: #6b7280;"><strong>Tarih:</strong> ${bookingDate}</p>
            <p style="margin: 8px 0; color: #6b7280;"><strong>Saat:</strong> ${bookingTime}</p>
            <p style="margin: 8px 0; color: #6b7280;"><strong>Durum:</strong> Onaylandı</p>
          </div>
          <div style="background: #fef3cd; padding: 15px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #f59e0b;">
            <p style="margin: 0; color: #92400e; font-size: 14px;">
              <strong>Önemli:</strong> Lütfen rezervasyon saatinizden 15 dakika önce hazır olun.
            </p>
          </div>
        </div>
      </div>
    `
  }),

  certificateGenerated: (userName, courseName, certificateId) => ({
    subject: `Sertifikanız Hazır! ${courseName} 🏆`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
        <div style="background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%); padding: 30px; text-align: center; border-radius: 10px 10px 0 0;">
          <h1 style="color: white; margin: 0; font-size: 28px;">Tebrikler! 🏆</h1>
        </div>
        <div style="background: #f8f9fa; padding: 30px; border-radius: 0 0 10px 10px;">
          <h2 style="color: #374151; margin-bottom: 20px;">Harika ${userName}!</h2>
          <p style="color: #6b7280; line-height: 1.6; margin-bottom: 20px;">
            <strong>${courseName}</strong> kursunu başarıyla tamamladınız ve sertifikanız hazır!
          </p>
          <div style="background: white; padding: 20px; border-radius: 8px; border-left: 4px solid #f59e0b;">
            <h3 style="color: #374151; margin-bottom: 15px;">Sertifika Bilgileri:</h3>
            <p style="margin: 8px 0; color: #6b7280;"><strong>Kurs:</strong> ${courseName}</p>
            <p style="margin: 8px 0; color: #6b7280;"><strong>Sertifika No:</strong> ${certificateId}</p>
            <p style="margin: 8px 0; color: #6b7280;"><strong>Durum:</strong> Aktif</p>
          </div>
          <div style="text-align: center; margin: 30px 0;">
            <a href="${process.env.NEXTAUTH_URL}/certificates" 
               style="background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%); 
                      color: white; 
                      padding: 15px 30px; 
                      text-decoration: none; 
                      border-radius: 8px; 
                      font-weight: bold;
                      display: inline-block;">
              Sertifikamı İndir
            </a>
          </div>
        </div>
      </div>
    `
  })
}

// Main email sending function
export async function sendEmail(to, template, templateData) {
  try {
    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
      console.warn('Email credentials not configured, skipping email send')
      return { success: false, error: 'Email not configured' }
    }

    const emailTemplate = templates[template]
    if (!emailTemplate) {
      throw new Error(`Template "${template}" not found`)
    }

    const { subject, html } = emailTemplate(...templateData)

    const mailOptions = {
      from: `"Pastacılık Kursu Platform" <${process.env.EMAIL_USER}>`,
      to,
      subject,
      html
    }

    const info = await transporter.sendMail(mailOptions)
    console.log('Email sent successfully:', info.messageId)
    
    return { success: true, messageId: info.messageId }
  } catch (error) {
    console.error('Error sending email:', error)
    return { success: false, error: error.message }
  }
}

// Specific email functions
export const emailService = {
  sendWelcomeEmail: (email, userName) => 
    sendEmail(email, 'welcome', [userName]),

  sendEnrollmentConfirmation: (email, userName, courseName, enrollmentDate) =>
    sendEmail(email, 'enrollmentConfirmation', [userName, courseName, enrollmentDate]),

  sendBookingConfirmation: (email, userName, courseName, bookingDate, bookingTime) =>
    sendEmail(email, 'bookingConfirmation', [userName, courseName, bookingDate, bookingTime]),

  sendCertificateNotification: (email, userName, courseName, certificateId) =>
    sendEmail(email, 'certificateGenerated', [userName, courseName, certificateId])
}