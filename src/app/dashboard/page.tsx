'use client'

import { useEffect, useState, memo, useCallback } from 'react'
import { motion } from 'framer-motion'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { useAuth } from '@/contexts/AuthContext'
import { useRouter } from 'next/navigation'
import { BookOpen, Calendar, Award, Clock, Users, Star } from 'lucide-react'
import Link from 'next/link'
import { formatPrice, formatDate } from '@/lib/utils'
import { toast } from 'sonner'

// Define interfaces for our data structures
interface Course {
  id: string
  title: string
  description?: string
  instructor_name?: string
  image_url?: string
  category?: string
  price?: number
  duration_hours?: number
}

interface Enrollment {
  id: string
  course_id: string
  progress: number
  nextClass?: string
  instructor?: string
  courses?: Course
  [key: string]: any // Allow additional properties
}

interface Schedule {
  id: string
  course_id?: string
  courseName?: string
  scheduled_date?: string
  date?: string
  start_time?: string
  time?: string
  type: string
  instructor?: string
  courses?: Course
  [key: string]: any // Allow additional properties
}

const DashboardPage = memo(function DashboardPage() {
  const { user, profile, loading } = useAuth()
  const router = useRouter()
  const [enrolledCourses, setEnrolledCourses] = useState<Enrollment[]>([])
  const [upcomingSchedules, setUpcomingSchedules] = useState<Schedule[]>([])
  const [dashboardStats, setDashboardStats] = useState({
    activeCourses: 0,
    completedLessons: 0,
    upcomingClasses: 0,
    totalHours: 0
  })
  const [dataLoading, setDataLoading] = useState(true)

  const redirectToSignIn = useCallback(() => {
    router.push('/auth/signin')
  }, [router])

  useEffect(() => {
    if (!loading && !user) {
      redirectToSignIn()
      return
    }
    
    if (user) {
      fetchDashboardData()
    }
  }, [user, loading, redirectToSignIn])

  const fetchDashboardData = async () => {
    if (!user?.id) return
    
    try {
      setDataLoading(true)
      
      // Fetch enrolled courses
      const coursesResponse = await fetch(`/api/enrollments?userId=${user.id}`)
      if (coursesResponse.ok) {
        const coursesData = await coursesResponse.json()
        setEnrolledCourses(coursesData.enrollments || [])
        
        // Update stats
        setDashboardStats(prev => ({
          ...prev,
          activeCourses: coursesData.enrollments?.length || 0
        }))
      }
      
      // Fetch upcoming schedules
      const schedulesResponse = await fetch(`/api/bookings/user?userId=${user.id}&status=upcoming`)
      if (schedulesResponse.ok) {
        const schedulesData = await schedulesResponse.json()
        setUpcomingSchedules(schedulesData.bookings || [])
        
        // Update stats
        setDashboardStats(prev => ({
          ...prev,
          upcomingClasses: schedulesData.bookings?.length || 0
        }))
      }
      
      // Fetch dashboard stats
      const statsResponse = await fetch(`/api/dashboard/student?userId=${user.id}`)
      if (statsResponse.ok) {
        const statsData = await statsResponse.json()
        setDashboardStats(prev => ({
          ...prev,
          completedLessons: statsData.stats?.completedCourses || 0,
          totalHours: Math.round((statsData.stats?.enrolledCourses || 0) * 2.5) // Estimate
        }))
      }
    } catch (error) {
      console.error('Error fetching dashboard data:', error)
      toast.error('Veriler yüklenirken bir hata oluştu')
    } finally {
      setDataLoading(false)
    }
  }

  // Helper functions to safely access properties
  const getCourseTitle = (item: any): string => {
    if (item.courses?.title) return item.courses.title;
    if (item.title) return item.title;
    return 'Kurs başlığı bulunamadı';
  };

  const getCourseDescription = (item: any): string => {
    if (item.courses?.description) return item.courses.description;
    if (item.description) return item.description;
    return 'Kurs açıklaması bulunamadı';
  };

  const getCourseInstructor = (item: any): string => {
    if (item.courses?.instructor_name) return item.courses.instructor_name;
    if (item.instructor) return item.instructor;
    return 'Eğitmen bilgisi bulunamadı';
  };

  const getCourseId = (item: any): string => {
    if (item.course_id) return item.course_id;
    return item.id || '';
  };

  const getScheduleDate = (item: any): string => {
    if (item.scheduled_date) return item.scheduled_date;
    if (item.date) return item.date;
    return new Date().toISOString().split('T')[0];
  };

  const getScheduleTime = (item: any): string => {
    if (item.start_time) return item.start_time;
    if (item.time) return item.time;
    return 'Saat belirlenmedi';
  };

  // Mock data as fallback while loading or if API fails
  const mockEnrolledCourses = [
    {
      id: '1',
      title: 'Temel Pasta Yapımı',
      description: 'Pasta yapımının temellerini öğrenin',
      progress: 75,
      nextClass: '2024-12-15',
      instructor: 'Chef Maria',
      image_url: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'
    },
    {
      id: '2',
      title: 'Online Cupcake Masterclass',
      description: 'Evde profesyonel cupcake yapın',
      progress: 40,
      nextClass: '2024-12-18',
      instructor: 'Chef John',
      image_url: 'https://images.unsplash.com/photo-1486427944299-d1955d23e34d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'
    }
  ]

  const mockSchedules = [
    {
      id: '1',
      courseName: 'Temel Pasta Yapımı',
      date: '2024-12-15',
      time: '14:00',
      type: 'IN_PERSON',
      instructor: 'Chef Maria'
    },
    {
      id: '2',
      courseName: 'Online Cupcake Masterclass',
      date: '2024-12-18',
      time: '16:00',
      type: 'ONLINE',
      instructor: 'Chef John'
    }
  ]

  // Use real data if available, otherwise use mock data
  const displayCourses = enrolledCourses.length > 0 ? enrolledCourses : mockEnrolledCourses
  const displaySchedules = upcomingSchedules.length > 0 ? upcomingSchedules : mockSchedules

  if (loading || dataLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-amber-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-pink-500"></div>
      </div>
    )
  }

  if (!user) {
    return null
  }

  // Stats cards data
  const statCards = [
    {
      title: 'Aktif Kurslar',
      value: dashboardStats.activeCourses,
      icon: <BookOpen className="h-6 w-6" />,
      color: 'bg-blue-500'
    },
    {
      title: 'Tamamlanan Dersler',
      value: dashboardStats.completedLessons,
      icon: <Award className="h-6 w-6" />,
      color: 'bg-green-500'
    },
    {
      title: 'Yaklaşan Dersler',
      value: dashboardStats.upcomingClasses,
      icon: <Calendar className="h-6 w-6" />,
      color: 'bg-orange-500'
    },
    {
      title: 'Toplam Saat',
      value: `${dashboardStats.totalHours}h`,
      icon: <Clock className="h-6 w-6" />,
      color: 'bg-purple-500'
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-amber-50 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Hoş geldin, {profile?.name || 'Değerli Öğrenci'}! 👋
          </h1>
          <p className="text-gray-600">
            Pastacılık yolculuğunda neler yapıyorsun, bir göz atalım.
          </p>
        </motion.div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {statCards.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                      <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                    </div>
                    <div className={`${stat.color} p-3 rounded-full text-white`}>
                      {stat.icon}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Enrolled Courses */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Card className="">
              <CardHeader className="">
                <CardTitle className="flex items-center gap-2">
                  <BookOpen className="h-5 w-5" />
                  Kayıtlı Kurslarım
                </CardTitle>
                <CardDescription className="">
                  Şu anda devam ettiğiniz kurslar
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {displayCourses.map((course, index) => (
                  <motion.div
                    key={course.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 + index * 0.1 }}
                    className="border rounded-lg p-4 hover:shadow-md transition-shadow"
                  >
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h3 className="font-semibold text-gray-900">
                          {getCourseTitle(course)}
                        </h3>
                        <p className="text-sm text-gray-600">
                          {getCourseDescription(course)}
                        </p>
                        <p className="text-xs text-gray-500 mt-1">
                          Eğitmen: {getCourseInstructor(course)}
                        </p>
                      </div>
                      <Badge variant="outline" className="ml-2">
                        %{course.progress || 0}
                      </Badge>
                    </div>
                    
                    <div className="w-full bg-gray-200 rounded-full h-2 mb-3">
                      <div 
                        className="bg-gradient-to-r from-pink-500 to-amber-500 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${course.progress || 0}%` }}
                      ></div>
                    </div>
                    
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">
                        Sonraki ders: {(course as any).nextClass || 'Tarih belirlenmedi'}
                      </span>
                      <Button className="" variant="default" size="sm" asChild>
                        <Link href={`/courses/${getCourseId(course)}`}>
                          Devam Et
                        </Link>
                      </Button>
                    </div>
                  </motion.div>
                ))}
                
                <Button variant="outline" size="default" className="w-full" asChild>
                  <Link href="/courses">
                    Yeni Kurs Keşfet
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </motion.div>

          {/* Upcoming Schedule */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Card className="">
              <CardHeader className="">
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  Yaklaşan Dersler
                </CardTitle>
                <CardDescription className="">
                  Planlanan ders programınız
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {displaySchedules.length > 0 ? (
                  displaySchedules.map((schedule, index) => (
                    <motion.div
                      key={schedule.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.6 + index * 0.1 }}
                      className="border rounded-lg p-4 hover:shadow-md transition-shadow"
                    >
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <h3 className="font-semibold text-gray-900">
                            {getCourseTitle(schedule)}
                          </h3>
                          <p className="text-sm text-gray-600">
                            Eğitmen: {getCourseInstructor(schedule)}
                          </p>
                          <div className="flex items-center gap-4 mt-2">
                            <span className="text-sm text-gray-600 flex items-center gap-1">
                              <Calendar className="h-4 w-4" />
                              {formatDate(getScheduleDate(schedule))}
                            </span>
                            <span className="text-sm text-gray-600 flex items-center gap-1">
                              <Clock className="h-4 w-4" />
                              {getScheduleTime(schedule)}
                            </span>
                          </div>
                        </div>
                        <Badge 
                          variant={schedule.type === 'ONLINE' ? 'default' : 'secondary'}
                          className="ml-2"
                        >
                          {schedule.type === 'ONLINE' ? 'Online' : 'Yüz Yüze'}
                        </Badge>
                      </div>
                    </motion.div>
                  ))
                ) : (
                  <div className="text-center py-8">
                    <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600 mb-4">Yaklaşan dersiniz bulunmuyor.</p>
                    <Button asChild variant="default" className="">
                      <Link href="/courses">
                        Yeni Rezervasyon Yap
                      </Link>
                    </Button>
                  </div>
                )}
                
                <Button variant="outline" size="default" className="w-full" asChild>
                  <Link href="/dashboard/schedules">
                    Tüm Programı Görüntüle
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-8"
        >
          <Card className="">
            <CardHeader className="">
              <CardTitle className="">Hızlı İşlemler</CardTitle>
              <CardDescription className="">
                Sık kullanılan işlemler
              </CardDescription>
            </CardHeader>
            <CardContent className="">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <Button variant="outline" size="default" asChild className="h-auto p-4 flex-col gap-2">
                  <Link href="/courses">
                    <BookOpen className="h-6 w-6" />
                    <span className="text-sm">Yeni Kurs</span>
                  </Link>
                </Button>
                <Button variant="outline" size="default" asChild className="h-auto p-4 flex-col gap-2">
                  <Link href="/dashboard/schedules">
                    <Calendar className="h-6 w-6" />
                    <span className="text-sm">Ders Planla</span>
                  </Link>
                </Button>
                <Button variant="outline" size="default" asChild className="h-auto p-4 flex-col gap-2">
                  <Link href="/dashboard/certificates">
                    <Award className="h-6 w-6" />
                    <span className="text-sm">Sertifikalar</span>
                  </Link>
                </Button>
                <Button variant="outline" size="default" asChild className="h-auto p-4 flex-col gap-2">
                  <Link href="/dashboard/profile">
                    <Users className="h-6 w-6" />
                    <span className="text-sm">Profil</span>
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  )
})

export default DashboardPage