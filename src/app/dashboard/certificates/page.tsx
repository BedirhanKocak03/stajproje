'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Award, Plus, Download, ArrowRight } from 'lucide-react'
import { useAuth } from '@/contexts/AuthContext'
import { CertificateCard, CertificateGenerator } from '@/components/certificates/CertificateGenerator'
import { toast } from 'sonner'
import Link from 'next/link'

interface Certificate {
  id: string
  [key: string]: any
}

export default function DashboardCertificates() {
  const { user, loading } = useAuth()
  const [certificates, setCertificates] = useState<Certificate[]>([])
  const [selectedCertificate, setSelectedCertificate] = useState<Certificate | null>(null)
  const [loadingCertificates, setLoadingCertificates] = useState(true)
  const [showGenerator, setShowGenerator] = useState(false)

  useEffect(() => {
    if (user) {
      fetchCertificates()
    }
  }, [user])

  const fetchCertificates = async () => {
    if (!user?.id) return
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

  const handleViewCertificate = (certificate: Certificate) => {
    setSelectedCertificate(certificate)
    setShowGenerator(true)
  }

  const handleDownloadCertificate = (certificate: Certificate) => {
    setSelectedCertificate(certificate)
    setShowGenerator(true)
    // The actual download will happen in the CertificateGenerator component
  }

  if (loading || loadingCertificates) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-amber-50 pt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center justify-center h-64">
            <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-pink-500"></div>
          </div>
        </div>
      </div>
    )
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-amber-50 pt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center py-16">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Giriş Gerekli</h1>
            <p className="text-gray-600 mb-6">Sertifikalarınızı görüntülemek için giriş yapmalısınız.</p>
            <Button asChild variant="default" size="default" className="bg-gradient-to-r from-pink-500 to-amber-500">
              <Link href="/auth/signin">Giriş Yap</Link>
            </Button>
          </div>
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
              size="default"
              className=""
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
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Sertifikalarım</h1>
              <p className="text-gray-600">Tamamladığınız kursların sertifikalarını görüntüleyin ve indirin.</p>
            </div>
            <Button asChild variant="default" size="default" className="bg-gradient-to-r from-pink-500 to-amber-500">
              <Link href="/courses" className="flex items-center">
                <Plus className="h-4 w-4 mr-2" />
                Yeni Kurs
              </Link>
            </Button>
          </div>
        </motion.div>

        {certificates.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
            {certificates.map((certificate, index) => (
              <motion.div
                key={certificate.id}
                initial={{ opacity: 0, y: 20, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: index * 0.1, type: "spring", stiffness: 100 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="group"
              >
                <div className="bg-gradient-to-br from-amber-50 to-orange-50 p-1 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500">
                  <Card className="bg-white/90 backdrop-blur-sm border-0 rounded-xl overflow-hidden h-full">
                    <CardHeader className="relative bg-gradient-to-r from-amber-500 to-orange-500 text-white p-6">
                      <div className="absolute top-4 right-4">
                        <div className="bg-white/20 backdrop-blur-sm rounded-full p-3">
                          <Award className="h-6 w-6 text-white" />
                        </div>
                      </div>
                      <div className="absolute -bottom-6 left-6">
                        <div className="bg-white rounded-full p-4 shadow-lg">
                          <Download className="h-6 w-6 text-amber-600" />
                        </div>
                      </div>
                      <div className="pr-16">
                        <h3 className="text-xl font-bold mb-2 line-clamp-2">
                          Sertifika
                        </h3>
                        <p className="text-amber-100 text-sm">
                          Başarı Belgesi
                        </p>
                      </div>
                    </CardHeader>
                    <CardContent className="p-6 pt-10">
                      <div className="text-center mb-6">
                        <div className="bg-gradient-to-r from-amber-500 to-orange-500 bg-clip-text text-transparent">
                          <h4 className="text-lg font-bold mb-2">
                            Sertifika #{certificate.id?.slice(-6) || 'N/A'}
                          </h4>
                        </div>
                        <p className="text-gray-600 text-sm">
                          Tebrikler! Bu kursu başarıyla tamamladınız.
                        </p>
                      </div>
                      
                      <div className="space-y-3 mb-6">
                        <div className="bg-amber-50 rounded-lg p-3">
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-600">Durum:</span>
                            <Badge className="bg-green-100 text-green-800" variant="default">
                              Tamamlandı
                            </Badge>
                          </div>
                        </div>
                        <div className="bg-orange-50 rounded-lg p-3">
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-600">Format:</span>
                            <span className="text-sm font-medium text-orange-600">PDF</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex gap-3">
                        <Button
                          onClick={() => handleViewCertificate(certificate)}
                          variant="outline"
                          size="sm"
                          className="flex-1 border-2 border-amber-200 hover:bg-amber-50 transition-colors"
                        >
                          Görüntüle
                        </Button>
                        <Button
                          onClick={() => handleDownloadCertificate(certificate)}
                          className="flex-1 bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-lg hover:shadow-xl transition-all duration-300"
                          variant="default"
                          size="sm"
                        >
                          <Download className="h-4 w-4 mr-1" />
                          İndir
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-20"
          >
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-12 shadow-xl max-w-lg mx-auto">
              <div className="relative mb-8">
                <div className="bg-gradient-to-r from-amber-500 to-orange-500 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                  <Award className="h-12 w-12 text-white" />
                </div>
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-yellow-400 rounded-full animate-bounce flex items-center justify-center">
                  <span className="text-xs font-bold text-yellow-800">✨</span>
                </div>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Henüz Sertifikanız Yok
              </h3>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Kursları tamamladığınızda sertifikalarınız burada görünecektir. Başarılı bir öğrenme yolculuğu için hemen yeni kurslar keşfedin!
              </p>
              <Button asChild className="bg-gradient-to-r from-amber-500 to-orange-500 text-white px-8 py-3 shadow-lg hover:shadow-xl transition-all duration-300" variant="default" size="default">
                <Link href="/courses" className="flex items-center space-x-2">
                  <Plus className="h-5 w-5" />
                  <span>Kursları Keşfet</span>
                  <ArrowRight className="h-5 w-5" />
                </Link>
              </Button>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  )
}