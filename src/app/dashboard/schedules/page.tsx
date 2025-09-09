'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Calendar } from '@/components/ui/calendar'
import { useAuth } from '@/contexts/AuthContext'
import { Calendar as CalendarIcon, Clock, MapPin, Video, Edit, Trash2, Plus } from 'lucide-react'
import { formatDate, formatTime } from '@/lib/utils'
import { toast } from 'sonner'

interface Course {
  id: string
  title: string
}

interface Booking {
  id: string
  scheduled_date: string
  start_time: string
  end_time: string
  type: 'ONLINE' | 'IN_PERSON'
  status: 'SCHEDULED' | 'COMPLETED' | 'CANCELLED'
  notes?: string
  meeting_url?: string
  courses?: Course
}

export default function MySchedules() {
  const { user, loading: authLoading } = useAuth()
  const [bookings, setBookings] = useState<Booking[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date())

  useEffect(() => {
    if (user && !authLoading) {
      fetchBookings()
    }
  }, [user, authLoading])

  const fetchBookings = async () => {
    if (!user?.id) {
      console.log('No user ID available')
      setLoading(false)
      return
    }
    
    try {
      console.log('Fetching bookings for user:', user.id)
      setLoading(true)
      const response = await fetch(`/api/bookings/user?userId=${user.id}`)
      
      console.log('Bookings API response status:', response.status)
      
      if (response.ok) {
        const data = await response.json()
        console.log('Bookings data received:', data)
        setBookings(data.bookings || [])
      } else {
        const errorData = await response.json()
        console.error('Failed to fetch bookings:', response.status, errorData)
        toast.error('Rezervasyonlar yüklenemedi: ' + (errorData.error || 'Bilinmeyen hata'))
      }
    } catch (error) {
      console.error('Error fetching bookings:', error)
      toast.error('Bir hata oluştu: ' + (error as Error).message)
    } finally {
      setLoading(false)
    }
  }

  const handleCancelBooking = async (bookingId: string) => {
    try {
      const response = await fetch(`/api/bookings/${bookingId}`, {
        method: 'DELETE'
      })
      
      if (response.ok) {
        const result = await response.json()
        toast.success(result.message || 'Rezervasyon iptal edildi')
        fetchBookings()
      } else {
        const error = await response.json()
        toast.error(error.error || 'Rezervasyon iptal edilemedi')
      }
    } catch (error) {
      console.error('Error canceling booking:', error)
      toast.error('Bir hata oluştu: ' + (error as Error).message)
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'SCHEDULED':
        return 'bg-green-100 text-green-800'
      case 'COMPLETED':
        return 'bg-blue-100 text-blue-800'
      case 'CANCELLED':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case 'SCHEDULED':
        return 'Planlandı'
      case 'COMPLETED':
        return 'Tamamlandı'
      case 'CANCELLED':
        return 'İptal Edildi'
      default:
        return 'Bilinmiyor'
    }
  }

  // Show loading state while auth is initializing or data is loading
  if (authLoading || loading) {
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

  // Show message if user is not logged in
  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-amber-50 pt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center py-8">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Rezervasyonlarım</h1>
            <p className="text-gray-600">Rezervasyonlarınızı görmek için giriş yapmanız gerekiyor.</p>
            <Button asChild className="mt-4" variant="default">
              <a href="/auth/signin">Giriş Yap</a>
            </Button>
          </div>
        </div>
      </div>
    )
  }

  const upcomingBookings = bookings.filter(booking => 
    new Date(booking.scheduled_date) >= new Date(new Date().setHours(0, 0, 0, 0)) && booking.status === 'SCHEDULED'
  )
  
  const pastBookings = bookings.filter(booking => 
    new Date(booking.scheduled_date) < new Date(new Date().setHours(0, 0, 0, 0)) || booking.status === 'CANCELLED' || booking.status === 'COMPLETED'
  )

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-amber-50 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Enhanced Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <div className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-3xl p-8 backdrop-blur-sm border border-white/20">
            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-3">
                  Rezervasyonlarım
                </h1>
                <p className="text-gray-600 text-lg">Ders rezervasyonlarınızı görüntüleyin ve yönetin.</p>
                <div className="flex items-center mt-4 space-x-6">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse"></div>
                    <span className="text-sm text-gray-600">{upcomingBookings.length} Yaklaşan Ders</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CalendarIcon className="h-4 w-4 text-purple-500" />
                    <span className="text-sm text-gray-600">Planlama Asistanı</span>
                  </div>
                </div>
              </div>
              <div className="hidden md:block">
                <div className="bg-white/50 rounded-2xl p-6 backdrop-blur-sm">
                  <Button asChild className="bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg hover:shadow-xl transition-all duration-300" variant="default" size="default">
                    <a href="/courses" className="flex items-center space-x-2">
                      <Plus className="h-5 w-5" />
                      <span>Yeni Rezervasyon</span>
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Calendar */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-1"
          >
            <Card className="bg-white/70 backdrop-blur-sm border-0 shadow-lg">
              <CardHeader className="">
                <CardTitle className="flex items-center">
                  <CalendarIcon className="h-5 w-5 mr-2" />
                  Takvim
                </CardTitle>
              </CardHeader>
              <CardContent className="">
                <Calendar
                  mode="single"
                  selected={selectedDate}
                  onSelect={setSelectedDate}
                  className="rounded-md border"
                  classNames={{}}
                  formatters={{}}
                  components={{}}
                />
              </CardContent>
            </Card>
          </motion.div>

          {/* Bookings */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-2 space-y-6"
          >
            {/* Enhanced Upcoming Bookings */}
            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-xl hover:shadow-2xl transition-all duration-300">
              <CardHeader className="bg-gradient-to-r from-green-500/10 to-blue-500/10 rounded-t-xl">
                <CardTitle className="flex items-center text-xl">
                  <div className="bg-gradient-to-r from-green-500 to-blue-500 p-2 rounded-lg mr-3">
                    <Clock className="h-5 w-5 text-white" />
                  </div>
                  Yaklaşan Dersler
                  <Badge className="ml-3 bg-green-100 text-green-800" variant="default">
                    {upcomingBookings.length}
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                {upcomingBookings.length > 0 ? (
                  <div className="space-y-4">
                    {upcomingBookings.map((booking) => (
                      <div key={booking.id} className="border rounded-lg p-4">
                        <div className="flex justify-between items-start mb-3">
                          <div>
                            <h3 className="font-semibold text-gray-900">
                              {booking.courses?.title || 'Kurs Başlığı Bulunamadı'}
                            </h3>
                          </div>
                          <Badge variant="default" className={getStatusColor(booking.status)}>
                            {getStatusText(booking.status)}
                          </Badge>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                          <div className="flex items-center text-sm text-gray-600">
                            <CalendarIcon className="h-4 w-4 mr-2" />
                            <span>{formatDate(booking.scheduled_date)}</span>
                          </div>
                          <div className="flex items-center text-sm text-gray-600">
                            <Clock className="h-4 w-4 mr-2" />
                            <span>{booking.start_time} - {booking.end_time}</span>
                          </div>
                          <div className="flex items-center text-sm text-gray-600">
                            {booking.type === 'ONLINE' ? (
                              <>
                                <Video className="h-4 w-4 mr-2" />
                                <span>Online</span>
                              </>
                            ) : (
                              <>
                                <MapPin className="h-4 w-4 mr-2" />
                                <span>Yüz Yüze</span>
                              </>
                            )}
                          </div>
                        </div>

                        {booking.notes && (
                          <div className="mb-4 p-3 bg-gray-50 rounded-lg">
                            <p className="text-sm text-gray-700">{booking.notes}</p>
                          </div>
                        )}

                        <div className="flex gap-2">
                          {booking.type === 'ONLINE' && booking.meeting_url && (
                            <Button size="sm" variant="default" className="bg-blue-600 hover:bg-blue-700">
                              <Video className="h-4 w-4 mr-2" />
                              Derse Katıl
                            </Button>
                          )}
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => handleCancelBooking(booking.id)}
                            className="text-red-600 hover:text-red-700"
                          >
                            <Trash2 className="h-4 w-4 mr-2" />
                            İptal Et
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <CalendarIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600">Yaklaşan dersiniz bulunmuyor.</p>
                    <Button asChild className="mt-4" variant="default">
                      <a href="/courses">Yeni Rezervasyon Yap</a>
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Past Bookings */}
            <Card className="bg-white/70 backdrop-blur-sm border-0 shadow-lg">
              <CardHeader className="">
                <CardTitle className="">Geçmiş Dersler</CardTitle>
              </CardHeader>
              <CardContent className="">
                {pastBookings.length > 0 ? (
                  <div className="space-y-4">
                    {pastBookings.map((booking) => (
                      <div key={booking.id} className="border rounded-lg p-4 opacity-75">
                        <div className="flex justify-between items-start mb-3">
                          <div>
                            <h3 className="font-semibold text-gray-900">
                              {booking.courses?.title || 'Kurs Başlığı Bulunamadı'}
                            </h3>
                          </div>
                          <Badge variant="default" className={getStatusColor(booking.status)}>
                            {getStatusText(booking.status)}
                          </Badge>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          <div className="flex items-center text-sm text-gray-600">
                            <CalendarIcon className="h-4 w-4 mr-2" />
                            <span>{formatDate(booking.scheduled_date)}</span>
                          </div>
                          <div className="flex items-center text-sm text-gray-600">
                            <Clock className="h-4 w-4 mr-2" />
                            <span>{booking.start_time} - {booking.end_time}</span>
                          </div>
                          <div className="flex items-center text-sm text-gray-600">
                            {booking.type === 'ONLINE' ? (
                              <>
                                <Video className="h-4 w-4 mr-2" />
                                <span>Online</span>
                              </>
                            ) : (
                              <>
                                <MapPin className="h-4 w-4 mr-2" />
                                <span>Yüz Yüze</span>
                              </>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <CalendarIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600">Geçmiş dersiniz bulunmuyor.</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  )
}