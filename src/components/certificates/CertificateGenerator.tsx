'use client'

import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Download, Award, Calendar, User, GraduationCap } from 'lucide-react'
import { formatDate } from '@/lib/utils'
import jsPDF from 'jspdf'
import html2canvas from 'html2canvas'

interface CertificateGeneratorProps {
  certificate: any
  onDownload?: () => void
}

interface CertificateCardProps {
  certificate: any
  onView?: (certificate: any) => void
  onDownload?: (certificate: any) => void
}

export function CertificateGenerator({ certificate, onDownload }: CertificateGeneratorProps) {
  const [generating, setGenerating] = useState(false)
  const certificateRef = useRef(null)

  const generatePDF = async () => {
    if (!certificateRef.current) return

    try {
      setGenerating(true)

      // Create canvas from the certificate element
      const canvas = await html2canvas(certificateRef.current, {
        scale: 2,
        useCORS: true,
        allowTaint: true,
        backgroundColor: '#ffffff'
      })

      // Create PDF
      const pdf = new jsPDF({
        orientation: 'landscape',
        unit: 'mm',
        format: 'a4'
      })

      const imgWidth = 297 // A4 landscape width in mm
      const imgHeight = (canvas.height * imgWidth) / canvas.width

      pdf.addImage(
        canvas.toDataURL('image/png'),
        'PNG',
        0,
        0,
        imgWidth,
        imgHeight
      )

      // Save the PDF
      pdf.save(`Sertifika-${certificate.certificate_id}.pdf`)
      
      if (onDownload) {
        onDownload()
      }

    } catch (error) {
      console.error('Error generating PDF:', error)
    } finally {
      setGenerating(false)
    }
  }

  return (
    <div className="space-y-6">
      {/* Certificate Preview */}
      <div 
        ref={certificateRef}
        className="bg-white p-12 shadow-2xl"
        style={{ 
          width: '842px', 
          height: '595px', 
          margin: '0 auto',
          position: 'relative',
          background: 'linear-gradient(135deg, #fff 0%, #f8f9fa 100%)'
        }}
      >
        {/* Decorative Border */}
        <div 
          className="absolute inset-4 border-4 border-amber-400"
          style={{
            borderImage: 'linear-gradient(45deg, #f59e0b, #d97706) 1'
          }}
        >
          {/* Inner Border */}
          <div className="absolute inset-2 border border-amber-300"></div>
        </div>

        {/* Content */}
        <div className="relative h-full flex flex-col justify-center items-center text-center space-y-6">
          {/* Header */}
          <div className="space-y-2">
            <div className="flex justify-center mb-4">
              <Award className="h-16 w-16 text-amber-500" />
            </div>
            <h1 className="text-4xl font-bold text-gray-800 mb-2">
              Başarı Sertifikası
            </h1>
            <p className="text-lg text-gray-600">
              Bu sertifika aşağıdaki kursu başarıyla tamamladığını belgeler
            </p>
          </div>

          {/* Student Name */}
          <div className="space-y-2">
            <p className="text-sm text-gray-500 uppercase tracking-wider">Takdim edildi</p>
            <h2 className="text-3xl font-bold text-gray-900 border-b-2 border-amber-400 pb-2 px-8">
              {certificate.profiles?.first_name} {certificate.profiles?.last_name}
            </h2>
          </div>

          {/* Course Details */}
          <div className="space-y-4">
            <p className="text-sm text-gray-500 uppercase tracking-wider">Kurs adı</p>
            <h3 className="text-2xl font-semibold text-gray-800">
              {certificate.courses?.title}
            </h3>
            
            <div className="flex justify-center space-x-8 text-sm text-gray-600">
              <div className="flex items-center space-x-1">
                <User className="h-4 w-4" />
                <span>Eğitmen: {certificate.courses?.instructor_name}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Calendar className="h-4 w-4" />
                <span>Süre: {certificate.courses?.duration_hours} saat</span>
              </div>
              <div className="flex items-center space-x-1">
                <GraduationCap className="h-4 w-4" />
                <span>Seviye: {certificate.courses?.level}</span>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="space-y-4 pt-6">
            <div className="flex justify-between items-center w-full max-w-md">
              <div className="text-center">
                <div className="border-b border-gray-400 w-32 mb-1"></div>
                <p className="text-xs text-gray-500">Tarih</p>
                <p className="text-sm font-medium">{formatDate(certificate.issued_at)}</p>
              </div>
              <div className="text-center">
                <div className="border-b border-gray-400 w-32 mb-1"></div>
                <p className="text-xs text-gray-500">Sertifika No</p>
                <p className="text-sm font-medium">{certificate.certificate_id}</p>
              </div>
            </div>
            
            <div className="text-center">
              <p className="text-xs text-gray-500">
                Pastacılık Kursu Platformu - www.pastryacademy.com
              </p>
            </div>
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute top-8 left-8 w-12 h-12 border-l-4 border-t-4 border-amber-400"></div>
        <div className="absolute top-8 right-8 w-12 h-12 border-r-4 border-t-4 border-amber-400"></div>
        <div className="absolute bottom-8 left-8 w-12 h-12 border-l-4 border-b-4 border-amber-400"></div>
        <div className="absolute bottom-8 right-8 w-12 h-12 border-r-4 border-b-4 border-amber-400"></div>
      </div>

      {/* Download Button */}
      <div className="text-center">
        <Button
          onClick={generatePDF}
          disabled={generating}
          className="bg-gradient-to-r from-pink-500 to-amber-500 text-white px-8 py-3"
          variant="default"
          size="lg"
        >
          {generating ? (
            <>
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
              PDF Oluşturuluyor...
            </>
          ) : (
            <>
              <Download className="h-5 w-5 mr-2" />
              Sertifikayı İndir (PDF)
            </>
          )}
        </Button>
      </div>
    </div>
  )
}

export function CertificateCard({ certificate, onView, onDownload }: CertificateCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3 }}
    >
      <Card className="bg-white/70 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300">
        <CardContent className="p-6">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center space-x-3">
              <div className="bg-gradient-to-r from-pink-500 to-amber-500 p-3 rounded-full">
                <Award className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">
                  {certificate.courses?.title}
                </h3>
                <p className="text-sm text-gray-600">
                  Eğitmen: {certificate.courses?.instructor_name}
                </p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-500">Tarih</p>
              <p className="text-sm font-medium">{formatDate(certificate.issued_at)}</p>
            </div>
          </div>

          <div className="space-y-2 mb-4">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Sertifika No:</span>
              <span className="font-mono text-xs">{certificate.certificate_id}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Kurs Süresi:</span>
              <span>{certificate.courses?.duration_hours} saat</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Seviye:</span>
              <span className="capitalize">{certificate.courses?.level}</span>
            </div>
          </div>

          <div className="flex space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => onView?.(certificate)}
              className="flex-1"
            >
              Görüntüle
            </Button>
            <Button
              size="sm"
              onClick={() => onDownload?.(certificate)}
              className="flex-1 bg-gradient-to-r from-pink-500 to-amber-500 text-white"
              variant="default"
            >
              <Download className="h-4 w-4 mr-1" />
              İndir
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}