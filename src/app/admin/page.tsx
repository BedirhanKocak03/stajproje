'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Users, 
  BookOpen, 
  Calendar, 
  DollarSign, 
  TrendingUp,
  Eye,
  Edit,
  Trash2,
  Plus,
  Filter
} from 'lucide-react'
import { useAuth } from '@/contexts/AuthContext'
import Link from 'next/link'
import Image from 'next/image'
import { formatPrice, formatDate } from '@/lib/utils'

export default function AdminDashboard() {
  const { user, profile, loading } = useAuth()
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalCourses: 0,
    totalBookings: 0,
    totalRevenue: 0
  })
  const [courses, setCourses] = useState<any[]>([])
  const [users, setUsers] = useState<any[]>([])
  const [bookings, setBookings] = useState<any[]>([])
  const [loadingData, setLoadingData] = useState(true)

  useEffect(() => {
    console.log('Admin Dashboard - Auth State Changed:', { user: !!user, profile: profile, role: profile?.role })
    if (user && profile && profile.role === 'ADMIN') {
      console.log('User is admin, fetching admin data')
      fetchAdminData()
    } else if (user && profile) {
      console.log('User is not admin, role:', profile.role)
    }
  }, [user, profile])

  const fetchAdminData = async () => {
    try {
      setLoadingData(true)
      console.log('Fetching admin data...')
      
      // Fetch admin statistics
      const statsResponse = await fetch('/api/dashboard/admin')
      console.log('Admin API response status:', statsResponse.status)
      
      if (statsResponse.ok) {
        const statsData = await statsResponse.json()
        console.log('Admin data received:', statsData)
        setStats(statsData.stats)
        setCourses(statsData.recentCourses || [])
        setUsers(statsData.recentUsers || [])
        setBookings(statsData.recentBookings || [])
      } else {
        const errorText = await statsResponse.text()
        console.error('Admin API error:', errorText)
      }
    } catch (error) {
      console.error('Error fetching admin data:', error)
    } finally {
      setLoadingData(false)
    }
  }

  if (loading || loadingData) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-pink-600"></div>
      </div>
    )
  }

  if (!user || !profile || profile.role !== 'ADMIN') {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Yetkisiz Erişim</h1>
          <p className="text-gray-600 mb-6">Bu sayfaya erişmek için admin yetkileriniz olmalıdır.</p>
        </div>
      </div>
    )
  }

  const statCards = [
    {
      title: 'Toplam Kullanıcı',
      value: stats.totalUsers,
      icon: <Users className="h-6 w-6" />,
      color: 'bg-blue-500'
    },
    {
      title: 'Toplam Kurs',
      value: stats.totalCourses,
      icon: <BookOpen className="h-6 w-6" />,
      color: 'bg-green-500'
    },
    {
      title: 'Toplam Rezervasyon',
      value: stats.totalBookings,
      icon: <Calendar className="h-6 w-6" />,
      color: 'bg-purple-500'
    },
    {
      title: 'Toplam Gelir',
      value: formatPrice(stats.totalRevenue),
      icon: <DollarSign className="h-6 w-6" />,
      color: 'bg-amber-500'
    }
  ]

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <h1 className="text-3xl font-bold text-gray-900">Admin Paneli</h1>
        <p className="text-gray-600">Platform yönetim ve istatistikleri</p>
      </motion.div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className="bg-white shadow">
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

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-white shadow">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Kurs Yönetimi</h3>
                <p className="text-gray-600">Kursları ekleyin ve düzenleyin</p>
              </div>
              <BookOpen className="h-8 w-8 text-green-500" />
            </div>
            <Link href="/admin/courses" className="mt-4 inline-block">
              <Button className="w-full bg-gradient-to-r from-green-500 to-teal-500 text-white">
                Kursları Yönet
              </Button>
            </Link>
          </CardContent>
        </Card>
        
        <Card className="bg-white shadow">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Kullanıcı Yönetimi</h3>
                <p className="text-gray-600">Kullanıcıları görüntüleyin</p>
              </div>
              <Users className="h-8 w-8 text-blue-500" />
            </div>
            <Button 
              variant="outline" 
              className="mt-4 w-full"
              onClick={() => document.getElementById('users-tab')?.click()}
            >
              Kullanıcıları Görüntüle
            </Button>
          </CardContent>
        </Card>
        
        <Card className="bg-white shadow">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Rezervasyonlar</h3>
                <p className="text-gray-600">Tüm rezervasyonları yönetin</p>
              </div>
              <Calendar className="h-8 w-8 text-purple-500" />
            </div>
            <Button 
              variant="outline" 
              className="mt-4 w-full"
              onClick={() => document.getElementById('bookings-tab')?.click()}
            >
              Rezervasyonları Görüntüle
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Recent Courses */}
      <Card className="bg-white shadow">
        <CardHeader>
          <CardTitle>Son Kurslar</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {courses.map((course) => (
              <div key={course.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center space-x-4">
                  <Image
                    src={course.image_url}
                    alt={course.title}
                    width={64}
                    height={64}
                    className="rounded-lg object-cover"
                  />
                  <div>
                    <h3 className="font-semibold text-gray-900">{course.title}</h3>
                    <p className="text-sm text-gray-600">{course.category}</p>
                    <div className="flex items-center space-x-2 mt-1">
                      <Badge variant="secondary">{course.category}</Badge>
                      <span className="text-sm text-gray-500">{formatPrice(course.price)}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Link href={`/admin/courses`}>
                    <Button variant="outline" size="sm">
                      <Edit className="h-4 w-4" />
                    </Button>
                  </Link>
                  <Button variant="outline" size="sm" className="text-red-600 hover:text-red-700">
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}