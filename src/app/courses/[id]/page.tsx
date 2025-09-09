'use client'

import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Calendar } from '@/components/ui/calendar'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { useAuth } from '@/contexts/AuthContext'
import { Clock, Users, Star, Calendar as CalendarIcon, MapPin, Video, ArrowLeft } from 'lucide-react'
import { formatPrice } from '@/lib/utils'
import { toast } from 'sonner'
import Image from 'next/image'
import Link from 'next/link'

export default function CourseDetailPage() {
  const params = useParams()
  const router = useRouter()
  const { user } = useAuth()
  const [course, setCourse] = useState(null)
  const [loading, setLoading] = useState(true)
  const [isBookingOpen, setIsBookingOpen] = useState(false)
  const [selectedDate, setSelectedDate] = useState(new Date())
  const [selectedTime, setSelectedTime] = useState('')
  const [selectedType, setSelectedType] = useState('')

  useEffect(() => {
    fetchCourse()
  }, [params.id])

  const fetchCourse = async () => {
    try {
      const response = await fetch(`/api/courses/${params.id}`)
      if (response.ok) {
        const data = await response.json()
        setCourse(data)
      } else {
        toast.error('Kurs bulunamadı')
        router.push('/courses')
      }
    } catch (error) {
      console.error('Error fetching course:', error)
      toast.error('Kurs yüklenirken bir hata oluştu')
    } finally {
      setLoading(false)
    }
  }

  const handleBooking = async () => {
    if (!user) {
      toast.error('Rezervasyon yapmak için giriş yapmanız gerekiyor')
      router.push('/auth/signin')
      return
    }

    if (!selectedDate || !selectedTime || !selectedType) {
      toast.error('Lütfen tüm alanları doldurun')
      return
    }

    try {
      // First, check if user is enrolled in the course
      const enrollmentResponse = await fetch(`/api/enrollments?userId=${user.id}`)
      if (!enrollmentResponse.ok) {
        toast.error('Kayıt durumu kontrol edilemedi')
        return
      }
      
      const enrollmentData = await enrollmentResponse.json()
      const isEnrolled = enrollmentData.enrollments?.some(
        (enrollment: any) => enrollment.course_id === params.id
      )
      
      // If not enrolled, create enrollment first
      if (!isEnrolled) {
        const enrollResponse = await fetch('/api/enrollments', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            courseId: params.id,
            userId: user.id
          })
        })
        
        if (!enrollResponse.ok) {
          const error = await enrollResponse.json()
          toast.error(`Kayıt oluşturulurken bir hata oluştu: ${error.error}`)
          return
        }
      }

      // Create the booking
      const bookingResponse = await fetch('/api/bookings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          courseId: params.id,
          userId: user.id,
          scheduledDate: selectedDate.toISOString().split('T')[0],
          startTime: `${selectedTime}:00`,
          endTime: calculateEndTime(selectedTime),
          type: selectedType
        })
      })

      if (bookingResponse.ok) {
        const result = await bookingResponse.json()
        toast.success('Rezervasyon başarıyla oluşturuldu!')
        setIsBookingOpen(false)
        router.push('/dashboard/schedules')
      } else {
        const error = await bookingResponse.json()
        toast.error(`Rezervasyon oluşturulurken bir hata oluştu: ${error.error}`)
      }
    } catch (error) {
      toast.error('Rezervasyon oluşturulurken bir hata oluştu')
    }
  }

  // Helper function to calculate end time (1 hour after start time)
  const calculateEndTime = (startTime: string) => {
    const [hours, minutes] = startTime.split(':').map(Number)
    const endHours = (hours + 1) % 24
    return `${endHours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:00`
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-amber-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-pink-500"></div>
      </div>
    )
  }

  if (!course) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-amber-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Kurs bulunamadı</h2>
          <Button asChild>
            <Link href="/courses">Kurslara Dön</Link>
          </Button>
        </div>
      </div>
    )
  }

  const timeSlots = [
    '09:00', '10:00', '11:00', '14:00', '15:00', '16:00', '17:00'
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-amber-50 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="mb-6"
        >
          <Button variant="ghost" asChild className="gap-2">
            <Link href="/courses">
              <ArrowLeft className="h-4 w-4" />
              Kurslara Dön
            </Link>
          </Button>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Course Image and Basic Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:col-span-2"
          >
            <Card className="overflow-hidden">
              <div className="relative h-64 sm:h-80">
                <Image
                  src={course.image_url || 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'}
                  alt={course.title}
                  fill
                  className="object-cover"
                />
                <div className="absolute top-4 left-4">
                  <Badge className={course.is_online ? 'bg-blue-500' : 'bg-green-500'}>
                    {course.is_online ? 'Online' : 'Yüz Yüze'}
                  </Badge>
                </div>
              </div>
              <CardContent className="p-6">
                <h1 className="text-3xl font-bold text-gray-900 mb-4">{course.title}</h1>
                
                <div className="flex items-center gap-6 mb-6 text-sm text-gray-600">
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    <span>{course.duration_hours} saat</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="h-4 w-4" />
                    <span>Max {course.max_students} kişi</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 text-yellow-500 fill-current" />
                    <span>{course.averageRating?.toFixed(1) || '0.0'}</span>
                    <span>({course.reviewCount || 0} değerlendirme)</span>
                  </div>
                </div>

                <Tabs defaultValue="description" className="w-full">
                  <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="description">Açıklama</TabsTrigger>
                    <TabsTrigger value="curriculum">Müfredat</TabsTrigger>
                    <TabsTrigger value="reviews">Değerlendirmeler</TabsTrigger>
                  </TabsList>
                  
                  <TabsContent value="description" className="mt-6">
                    <div className="prose max-w-none">
                      <p className="text-gray-700 leading-relaxed">
                        {course.description || 'Bu kurs için henüz açıklama eklenmemiş.'}
                      </p>
                      
                      <div className="mt-6 grid md:grid-cols-2 gap-4">
                        <div className="bg-gray-50 p-4 rounded-lg">
                          <h4 className="font-semibold text-gray-900 mb-2">Kurs Türü</h4>
                          <div className="flex items-center gap-2">
                            {course.is_online ? (
                              <>
                                <Video className="h-4 w-4 text-blue-500" />
                                <span className="text-sm">Online Ders</span>
                              </>
                            ) : (
                              <>
                                <MapPin className="h-4 w-4 text-green-500" />
                                <span className="text-sm">Yüz Yüze Ders</span>
                              </>
                            )}
                          </div>
                        </div>
                        
                        <div className="bg-gray-50 p-4 rounded-lg">
                          <h4 className="font-semibold text-gray-900 mb-2">Kategori</h4>
                          <Badge variant="outline">{course.category}</Badge>
                        </div>
                      </div>
                    </div>
                  </TabsContent>
                  
                  <TabsContent value="curriculum" className="mt-6">
                    <div className="space-y-4">
                      {[
                        'Temel pasta hamuru hazırlama teknikleri',
                        'Krema ve dolgu çeşitleri',
                        'Dekorasyon yöntemleri',
                        'Pişirme sıcaklık ve süreleri',
                        'Sunum teknikleri',
                        'Hijyen ve güvenlik kuralları'
                      ].map((item, index) => (
                        <div key={index} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                          <div className="bg-pink-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm">
                            {index + 1}
                          </div>
                          <span className="text-gray-700">{item}</span>
                        </div>
                      ))}
                    </div>
                  </TabsContent>
                  
                  <TabsContent value="reviews" className="mt-6">
                    <div className="space-y-4">
                      {course.reviewCount > 0 ? (
                        <p className="text-gray-600">Değerlendirmeler yükleniyor...</p>
                      ) : (
                        <p className="text-gray-600">Bu kurs için henüz değerlendirme yapılmamış.</p>
                      )}
                    </div>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </motion.div>

          {/* Booking Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle className="text-2xl text-pink-600">
                  {formatPrice(course.price)}
                </CardTitle>
                <CardDescription>
                  Kurs kayıt ücreti
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Dialog open={isBookingOpen} onOpenChange={setIsBookingOpen}>
                  <DialogTrigger asChild>
                    <Button className="w-full bg-gradient-to-r from-pink-500 to-amber-500 hover:from-pink-600 hover:to-amber-600">
                      Hemen Kaydol
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-md">
                    <DialogHeader>
                      <DialogTitle>Ders Rezervasyonu</DialogTitle>
                      <DialogDescription>
                        Lütfen ders tarihi, saati ve türünü seçin.
                      </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4">
                      <div>
                        <Label>Tarih Seçin</Label>
                        <Calendar
                          mode="single"
                          selected={selectedDate}
                          onSelect={setSelectedDate}
                          disabled={(date) => date < new Date() || date.getDay() === 0}
                          className="rounded-md border w-full"
                        />
                      </div>
                      
                      <div>
                        <Label>Saat Seçin</Label>
                        <Select value={selectedTime} onValueChange={setSelectedTime}>
                          <SelectTrigger>
                            <SelectValue placeholder="Saat seçin" />
                          </SelectTrigger>
                          <SelectContent>
                            {timeSlots.map((time) => (
                              <SelectItem key={time} value={time}>
                                {time}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      
                      <div>
                        <Label>Ders Türü</Label>
                        <Select value={selectedType} onValueChange={setSelectedType}>
                          <SelectTrigger>
                            <SelectValue placeholder="Ders türü seçin" />
                          </SelectTrigger>
                          <SelectContent>
                            {course.is_online && (
                              <SelectItem value="ONLINE">Online</SelectItem>
                            )}
                            <SelectItem value="IN_PERSON">Yüz Yüze</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      
                      <Button onClick={handleBooking} className="w-full">
                        Rezervasyon Oluştur
                      </Button>
                    </div>
                  </DialogContent>
                </Dialog>

                <div className="space-y-2 pt-4 border-t">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Kurs ücreti</span>
                    <span className="font-medium">{formatPrice(course.price)}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Platform ücreti</span>
                    <span className="font-medium">Ücretsiz</span>
                  </div>
                  <div className="flex items-center justify-between font-semibold border-t pt-2">
                    <span>Toplam</span>
                    <span className="text-pink-600">{formatPrice(course.price)}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  )
}