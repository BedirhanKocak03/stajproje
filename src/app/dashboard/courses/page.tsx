'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { useAuth } from '@/contexts/AuthContext'
import { Star, Award, Plus, BookOpen, Clock, Users, Calendar, ArrowRight } from 'lucide-react'
import { formatPrice, formatDate } from '@/lib/utils'
import Link from 'next/link'
import Image from 'next/image'

interface Course {
  id: string
  title: string
  description: string
  duration_hours: number
  max_students: number
  image_url: string
  category: string
}

interface Enrollment {
  id: string
  status: 'active' | 'completed' | 'cancelled'
  progress: number
  enrolled_at: string
  courses: Course
}

export default function MyCourses() {
  const { user } = useAuth()
  const [enrollments, setEnrollments] = useState<Enrollment[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (user) {
      fetchEnrollments()
    }
  }, [user])

  const fetchEnrollments = async () => {
    if (!user?.id) return
    try {
      const response = await fetch(`/api/enrollments?userId=${user.id}`)
      if (response.ok) {
        const data = await response.json()
        setEnrollments(data.enrollments || [])
      }
    } catch (error) {
      console.error('Error fetching enrollments:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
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

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-amber-50 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Enhanced Header with Gradient Background */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12 relative"
        >
          <div className="bg-gradient-to-r from-pink-500/10 to-amber-500/10 rounded-3xl p-8 backdrop-blur-sm border border-white/20">
            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-4xl font-bold bg-gradient-to-r from-pink-600 to-amber-600 bg-clip-text text-transparent mb-3">
                  Kurslarım
                </h1>
                <p className="text-gray-600 text-lg">Kayıtlı olduğunuz kursları görüntüleyin ve yönetin.</p>
                <div className="flex items-center mt-4 space-x-6">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="text-sm text-gray-600">{enrollments.length} Aktif Kurs</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <BookOpen className="h-4 w-4 text-pink-500" />
                    <span className="text-sm text-gray-600">Öğrenmeye Devam Et</span>
                  </div>
                </div>
              </div>
              <div className="hidden md:block">
                <div className="bg-white/50 rounded-2xl p-6 backdrop-blur-sm">
                  <Button asChild className="bg-gradient-to-r from-pink-500 to-amber-500 text-white shadow-lg hover:shadow-xl transition-all duration-300" variant="default" size="default">
                    <Link href="/courses" className="flex items-center space-x-2">
                      <Plus className="h-5 w-5" />
                      <span>Yeni Kurs Keşfet</span>
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {enrollments.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
            {enrollments.map((enrollment, index) => (
              <motion.div
                key={enrollment.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="group"
              >
                <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden h-full">
                  <CardHeader className="p-0 relative">
                    <div className="relative h-52 w-full overflow-hidden">
                      <Image
                        src={enrollment.courses?.image_url || '/images/course-placeholder.jpg'}
                        alt={enrollment.courses?.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                      <div className="absolute top-4 right-4">
                        <Badge 
                          variant={enrollment.status === 'active' ? 'default' : 'secondary'}
                          className={`${
                            enrollment.status === 'active' 
                              ? 'bg-green-500 text-white shadow-lg' 
                              : 'bg-gray-500 text-white'
                          } backdrop-blur-sm`}
                        >
                          {enrollment.status === 'active' ? 'Aktif' : 'Tamamlandı'}
                        </Badge>
                      </div>
                      <div className="absolute bottom-4 left-4 right-4">
                        <h3 className="font-bold text-lg text-white mb-1 line-clamp-2">
                          {enrollment.courses?.title}
                        </h3>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="p-6">
                    <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                      {enrollment.courses?.description}
                    </p>

                    {/* Enhanced Progress Section */}
                    <div className="mb-6">
                      <div className="flex justify-between text-sm mb-3">
                        <span className="text-gray-600 font-medium">İlerleme Durumu</span>
                        <span className="font-bold text-pink-600">{enrollment.progress || 0}%</span>
                      </div>
                      <div className="relative">
                        <Progress value={enrollment.progress || 0} className="h-3 bg-gray-100" />
                        <div className="absolute inset-0 bg-gradient-to-r from-pink-500 to-amber-500 rounded-full opacity-20" />
                      </div>
                      <div className="flex justify-between text-xs text-gray-500 mt-2">
                        <span>Başlangıç</span>
                        <span>Tamamlandı</span>
                      </div>
                    </div>

                    {/* Course Details with Icons */}
                    <div className="space-y-3 mb-6">
                      <div className="flex items-center text-sm text-gray-600">
                        <div className="bg-pink-100 p-2 rounded-lg mr-3">
                          <Clock className="h-4 w-4 text-pink-600" />
                        </div>
                        <span className="font-medium">{enrollment.courses?.duration_hours} saat eğitim</span>
                      </div>
                      <div className="flex items-center text-sm text-gray-600">
                        <div className="bg-amber-100 p-2 rounded-lg mr-3">
                          <Users className="h-4 w-4 text-amber-600" />
                        </div>
                        <span className="font-medium">Max {enrollment.courses?.max_students} kişilik sınıf</span>
                      </div>
                      <div className="flex items-center text-sm text-gray-600">
                        <div className="bg-blue-100 p-2 rounded-lg mr-3">
                          <Calendar className="h-4 w-4 text-blue-600" />
                        </div>
                        <span className="font-medium">Kayıt: {formatDate(enrollment.enrolled_at)}</span>
                      </div>
                    </div>

                    {/* Enhanced Action Buttons */}
                    <div className="flex gap-3">
                      <Button asChild className="flex-1 bg-gradient-to-r from-pink-500 to-amber-500 text-white shadow-lg hover:shadow-xl transition-all duration-300" variant="default" size="default">
                        <Link href={`/courses/${enrollment.courses?.id}`} className="flex items-center justify-center space-x-2">
                          <BookOpen className="h-4 w-4" />
                          <span>Kursa Devam Et</span>
                        </Link>
                      </Button>
                      {enrollment.status === 'completed' && (
                        <Button asChild variant="outline" size="sm" className="border-2 border-amber-200 hover:bg-amber-50 transition-colors">
                          <Link href={`/dashboard/certificates?courseId=${enrollment.courses?.id}`} className="flex items-center space-x-1">
                            <Award className="h-4 w-4" />
                            <span>Sertifika</span>
                          </Link>
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-20"
          >
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-12 shadow-xl max-w-md mx-auto">
              <div className="relative mb-8">
                <div className="bg-gradient-to-r from-pink-500 to-amber-500 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <BookOpen className="h-10 w-10 text-white" />
                </div>
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-yellow-400 rounded-full animate-bounce"></div>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Henüz kayıtlı kursunuz yok
              </h3>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Yeni kurslar keşfedin ve öğrenme yolculuğunuza başlayın! Uzman eğitmenlerimizden profesyonel pastacılık eğitimi alın.
              </p>
              <Button asChild className="bg-gradient-to-r from-pink-500 to-amber-500 text-white px-8 py-3 shadow-lg hover:shadow-xl transition-all duration-300" variant="default" size="default">
                <Link href="/courses" className="flex items-center space-x-2">
                  <Star className="h-5 w-5" />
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