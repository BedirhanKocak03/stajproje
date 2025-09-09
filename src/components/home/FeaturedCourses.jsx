'use client'

import { useState, useEffect, memo, useCallback } from 'react'
import { motion } from 'framer-motion'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import Link from 'next/link'
import Image from 'next/image'
import { Clock, Users, Star } from 'lucide-react'
import { formatPrice } from '@/lib/utils'
import { CourseCardSkeleton } from '@/components/ui/loading'

// Optimized animation variants
const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.1,
      duration: 0.5,
      ease: "easeOut"
    }
  }),
  hover: {
    y: -8,
    transition: { duration: 0.3 }
  }
}

const CourseCard = memo(function CourseCard({ course, index }) {
  return (
    <motion.div
      custom={index}
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      whileHover="hover"
      viewport={{ once: true, margin: "-50px" }}
    >
      <Card className="overflow-hidden hover:shadow-xl transition-shadow duration-300 h-full">
        <div className="relative h-48 overflow-hidden">
          <Image
            src={course.image_url || '/placeholder-course.jpg'}
            alt={course.title}
            fill
            className="object-cover transition-transform duration-300 hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            quality={75}
          />
          {course.level && (
            <Badge className="absolute top-2 left-2 bg-pink-500 text-white">
              {course.level}
            </Badge>
          )}
        </div>
        <CardHeader className="pb-2">
          <CardTitle className="text-lg line-clamp-2">{course.title}</CardTitle>
          <CardDescription className="line-clamp-2">
            {course.description}
          </CardDescription>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
            {course.duration_hours && (
              <div className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                <span>{course.duration_hours} saat</span>
              </div>
            )}
            {course.max_students && (
              <div className="flex items-center gap-1">
                <Users className="h-4 w-4" />
                <span>{course.max_students} kişi</span>
              </div>
            )}
            <div className="flex items-center gap-1">
              <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
              <span>4.8</span>
            </div>
          </div>
          
          <div className="flex justify-between items-center">
            <div className="text-xl font-bold text-pink-600">
              {formatPrice(course.price)}
            </div>
            <Button size="sm" asChild className="bg-gradient-to-r from-pink-500 to-amber-500 hover:from-pink-600 hover:to-amber-600">
              <Link href={`/courses/${course.id}`}>
                İncele
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
})

export const FeaturedCourses = memo(function FeaturedCourses() {
  const [courses, setCourses] = useState([])
  const [loading, setLoading] = useState(true)

  const fetchFeaturedCourses = useCallback(async () => {
    try {
      const response = await fetch('/api/courses?limit=3')
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }
      
      const data = await response.json()
      setCourses(data.courses || [])
    } catch (error) {
      console.error('Error fetching courses:', error)
      setCourses([])
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchFeaturedCourses()
  }, [fetchFeaturedCourses])

  if (loading) {
    return (
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Öne Çıkan Kurslar
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              En popüler ve kaliteli kurslarımızla pastacılık yolculuğunuza başlayın
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[...Array(3)].map((_, i) => (
              <CourseCardSkeleton key={i} />
            ))}
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Öne Çıkan Kurslar
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            En popüler ve kaliteli kurslarımızla pastacılık yolculuğunuza başlayın.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course, index) => (
            <CourseCard key={course.id} course={course} index={index} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Button asChild size="lg" variant="outline" className="hover:bg-pink-50 hover:border-pink-300">
            <Link href="/courses">
              Tüm Kursları Görüntüle
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  )
})