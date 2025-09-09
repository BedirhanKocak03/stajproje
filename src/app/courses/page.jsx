'use client'

import { useState, useEffect, memo, useCallback, useMemo } from 'react'
import { motion } from 'framer-motion'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import Link from 'next/link'
import Image from 'next/image'
import { Clock, Users, Star, Search, Filter } from 'lucide-react'
import { formatPrice } from '@/lib/utils'
import { OptimizedImage, MinimalMotion } from '@/components/ui/optimized'
import { CourseCardSkeleton } from '@/components/ui/loading'

// Optimized Course Card component
const CourseCard = memo(function CourseCard({ course, index }) {
  return (
    <MinimalMotion index={index} className="h-full">
      <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-300 h-full card-hover">
        <div className="relative h-48 overflow-hidden">
          <OptimizedImage
            src={course.image_url || 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'}
            alt={course.title}
            width={400}
            height={200}
            className="object-cover w-full h-full transition-transform duration-300 hover:scale-105"
            quality={75}
          />
          <Badge className="absolute top-2 left-2 bg-pink-500 text-white">
            {course.category || 'Kurs'}
          </Badge>
        </div>
        
        <CardHeader>
          <CardTitle className="line-clamp-2 text-lg">{course.title}</CardTitle>
          <CardDescription className="line-clamp-3">
            {course.description}
          </CardDescription>
        </CardHeader>
        
        <CardContent className="pt-0">
          <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
            {course.duration_hours && (
              <div className="flex items-center">
                <Clock className="h-4 w-4 mr-1" />
                <span>{course.duration_hours}h</span>
              </div>
            )}
            {course.max_students && (
              <div className="flex items-center">
                <Users className="h-4 w-4 mr-1" />
                <span>Max {course.max_students}</span>
              </div>
            )}
            <div className="flex items-center">
              <Star className="h-4 w-4 mr-1 text-yellow-500 fill-current" />
              <span>4.8</span>
            </div>
          </div>
          
          <div className="flex items-center justify-between">
            <span className="text-xl font-bold text-pink-600">
              {formatPrice(course.price)}
            </span>
            <Button asChild size="sm" className="bg-gradient-to-r from-pink-500 to-amber-500 hover:from-pink-600 hover:to-amber-600">
              <Link href={`/courses/${course.id}`}>
                Detaylar
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </MinimalMotion>
  )
})

export default function CoursesPage() {
  const [courses, setCourses] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')

  const categories = useMemo(() => [
    { value: 'all', label: 'Tüm Kategoriler' },
    { value: 'Temel Kurslar', label: 'Temel Kurslar' },
    { value: 'Online Kurslar', label: 'Online Kurslar' },
    { value: 'İleri Seviye', label: 'İleri Seviye' },
    { value: 'Özel Atölyeler', label: 'Özel Atölyeler' }
  ], [])

  useEffect(() => {
    fetchCourses()
  }, [selectedCategory])

  const fetchCourses = async () => {
    try {
      setLoading(true)
      const params = new URLSearchParams()
      if (selectedCategory !== 'all') {
        params.append('category', selectedCategory)
      }

      const response = await fetch(`/api/courses?${params}`)
      const data = await response.json()
      
      if (response.ok) {
        setCourses(data.courses || [])
      }
    } catch (error) {
      console.error('Error fetching courses:', error)
    } finally {
      setLoading(false)
    }
  }

  const filteredCourses = courses.filter(course =>
    course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    course.description?.toLowerCase().includes(searchTerm.toLowerCase())
  )

  if (loading) {
    return (
      <div className="min-h-screen pt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="bg-white rounded-xl p-6 animate-pulse">
                <div className="h-48 bg-gray-200 rounded-lg mb-4" />
                <div className="h-4 bg-gray-200 rounded mb-2" />
                <div className="h-3 bg-gray-200 rounded w-2/3" />
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen pt-20">
      {/* Header */}
      <section className="bg-gradient-to-r from-pink-500 to-amber-500 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
              Pastacılık Kursları
            </h1>
            <p className="text-xl text-pink-100 max-w-2xl mx-auto">
              Profesyonel pastry şeflerinden öğrenin ve yeteneklerinizi geliştirin
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filters */}
      <section className="py-8 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <Input
                placeholder="Kurs ara..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Filter className="h-5 w-5 text-gray-500" />
                <span className="text-sm font-medium">Kategori:</span>
              </div>
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="w-48">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((category) => (
                    <SelectItem key={category.value} value={category.value}>
                      {category.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </section>

      {/* Courses Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredCourses.length === 0 ? (
            <div className="text-center py-16">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Kurs bulunamadı
              </h3>
              <p className="text-gray-600">
                Arama kriterlerinizi değiştirerek tekrar deneyin.
              </p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredCourses.map((course, index) => (
                <motion.div
                  key={course.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Card className="h-full hover:shadow-lg transition-shadow duration-300 group">
                    <div className="relative h-48 overflow-hidden rounded-t-lg">
                      <Image
                        src={course.image_url || '/placeholder-course.jpg'}
                        alt={course.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <Badge 
                        className={`absolute top-3 left-3 ${course.is_online ? 'bg-blue-500' : 'bg-green-500'}`}
                      >
                        {course.is_online ? 'Online' : 'Yüz Yüze'}
                      </Badge>
                    </div>
                    
                    <CardHeader className="pb-2">
                      <CardTitle className="line-clamp-2 text-lg">{course.title}</CardTitle>
                      <CardDescription className="line-clamp-2">
                        {course.description}
                      </CardDescription>
                    </CardHeader>
                    
                    <CardContent className="pt-0">
                      <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
                        <div className="flex items-center">
                          <Clock className="h-4 w-4 mr-1" />
                          <span>{course.duration_hours}h</span>
                        </div>
                        <div className="flex items-center">
                          <Users className="h-4 w-4 mr-1" />
                          <span>{course.max_students}</span>
                        </div>
                        <div className="flex items-center">
                          <Star className="h-4 w-4 mr-1 text-yellow-500 fill-current" />
                          <span>{course.averageRating?.toFixed(1) || '0.0'}</span>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <span className="text-xl font-bold text-pink-600">
                          {formatPrice(course.price)}
                        </span>
                        <Button asChild size="sm">
                          <Link href={`/courses/${course.id}`}>
                            Detaylar
                          </Link>
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}