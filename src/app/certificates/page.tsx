'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Award, Plus, Download } from 'lucide-react'
import { useAuth } from '@/contexts/AuthContext'
import { CertificateCard, CertificateGenerator } from '@/components/certificates/CertificateGenerator'
import { toast } from 'sonner'

export default function CertificatesPage() {
  const { user, loading } = useAuth()
  const [certificates, setCertificates] = useState([])
  const [selectedCertificate, setSelectedCertificate] = useState(null)
  const [loadingCertificates, setLoadingCertificates] = useState(true)
  const [showGenerator, setShowGenerator] = useState(false)

  useEffect(() => {
    if (user) {
      fetchCertificates()
    }
  }, [user])

  const fetchCertificates = async () => {
    try {
      setLoadingCertificates(true)
      const response = await fetch(`/api/certificates?userId=${user.id}`)
      if (response.ok) {
        const data = await response.json()
        setCertificates(data.certificates)
      }
    } catch (error) {
      console.error('Error fetching certificates:', error)
      toast.error('Sertifikalar yüklenirken hata oluştu')
    } finally {
      setLoadingCertificates(false)
    }
  }

  const handleViewCertificate = (certificate) => {
    setSelectedCertificate(certificate)
    setShowGenerator(true)
  }

  const handleDownloadCertificate = (certificate) => {
    setSelectedCertificate(certificate)
    setShowGenerator(true)
    // The actual download will happen in the CertificateGenerator component
  }

  const handleGenerateNew = async (courseId) => {
    try {
      const response = await fetch('/api/certificates', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          userId: user.id,
          courseId: courseId
        })
      })

      if (response.ok) {
        const data = await response.json()
        toast.success(data.message)
        fetchCertificates()
        if (data.certificate) {
          handleViewCertificate(data.certificate)
        }
      } else {
        const error = await response.json()
        toast.error(error.error || 'Sertifika oluşturulurken hata oluştu')
      }
    } catch (error) {
      console.error('Error generating certificate:', error)
      toast.error('Sertifika oluşturulurken hata oluştu')
    }
  }

  if (loading || loadingCertificates) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-pink-600"></div>
      </div>
    )
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Giriş Gerekli</h1>
          <p className="text-gray-600">Sertifikalarınızı görüntülemek için giriş yapmalısınız.</p>
        </div>
      </div>
    )
  }

  if (showGenerator && selectedCertificate) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-amber-50 pt-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-6 flex items-center justify-between">
            <h1 className="text-3xl font-bold text-gray-900">Sertifika Görüntüle</h1>
            <Button
              variant="outline"
              onClick={() => {
                setShowGenerator(false)
                setSelectedCertificate(null)
              }}
            >
              Geri Dön
            </Button>
          </div>

          <CertificateGenerator 
            certificate={selectedCertificate}
            onDownload={() => toast.success('Sertifika indirildi!')}
          />
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-amber-50 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Sertifikalarım</h1>
          <p className="text-gray-600">Tamamladığınız kursların sertifikalarını görüntüleyin ve indirin.</p>
        </motion.div>

        {certificates.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certificates.map((certificate, index) => (
              <motion.div
                key={certificate.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <CertificateCard
                  certificate={certificate}
                  onView={handleViewCertificate}
                  onDownload={handleDownloadCertificate}
                />
              </motion.div>
            ))}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-16"
          >
            <Card className="bg-white/70 backdrop-blur-sm border-0 shadow-lg max-w-md mx-auto">
              <CardContent className="p-8">
                <Award className="h-16 w-16 text-gray-400 mx-auto mb-6" />
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  Henüz Sertifikanız Yok
                </h3>
                <p className="text-gray-600 mb-6">
                  Kursları tamamladığınızda sertifikalarınız burada görünecektir.
                </p>
                <Button 
                  className="bg-gradient-to-r from-pink-500 to-amber-500 text-white"
                  onClick={() => window.location.href = '/courses'}
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Kurslara Göz At
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </div>
    </div>
  )
}