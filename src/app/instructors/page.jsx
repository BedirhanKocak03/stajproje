'use client'

import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { ChefHat, Award, Users, Star, MapPin, Calendar } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

export default function InstructorsPage() {
  const instructors = [
    {
      id: 1,
      name: 'Chef Maria Rossi',
      title: 'Temel Pastacılık Uzmanı',
      experience: '15+ yıl',
      specialty: 'Klasik Pastalar',
      location: 'İstanbul',
      students: '500+',
      rating: 4.9,
      courses: ['Temel Pasta Yapımı', 'İleri Seviye Tekniker'],
      bio: 'İtalya\'da eğitim almış, ödüllü pastane şefi. Avrupa\'nın en prestijli pastanelerinde çalışmış.',
      achievements: ['Avrupa Pastacılık Ödülü 2019', 'Master Chef Certificate', 'Culinary Arts Degree'],
      image: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'
    },
    {
      id: 2,
      name: 'Chef Victoria Swan',
      title: 'Wedding Cake Master',
      experience: '20+ yıl',
      specialty: 'Düğün Pastaları',
      location: 'İstanbul',
      students: '200+',
      rating: 5.0,
      courses: ['Wedding Cake Design', 'Luxury Decorations'],
      bio: 'Kraliyet düğünleri dahil 500+ düğün pastası tasarımcısı. Uluslararası cake show jüri üyesi.',
      achievements: ['Royal Wedding Designer', 'International Cake Judge', 'TV Show Host'],
      image: 'https://images.unsplash.com/photo-1594736797933-d0d0eb5a0c65?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'
    },
    {
      id: 3,
      name: 'Chef Alex Chen',
      title: 'Modern Pastry Artist',
      experience: '12+ yıl',
      specialty: 'Çağdaş Tasarımlar',
      location: 'İstanbul',
      students: '350+',
      rating: 4.8,
      courses: ['Cupcake Masterclass', 'Modern Techniques'],
      bio: 'Asya ve Avrupa pastacılık geleneklerini harmanlayan yenilikçi tekniklerin öncüsü.',
      achievements: ['Innovation Award 2021', 'Published Author', 'YouTube Creator'],
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'
    },
    {
      id: 4,
      name: 'Chef Sophie Dubois',
      title: 'French Pastry Expert',
      experience: '18+ yıl',
      specialty: 'Fransız Pastacılığı',
      location: 'İstanbul',
      students: '400+',
      rating: 4.9,
      courses: ['Advanced French Pastry', 'Macaron Mastery'],
      bio: 'Paris\'in en ünlü pastanelerinde eğitim almış. Fransız pastacılık sanatının İstanbul\'daki elçisi.',
      achievements: ['Le Cordon Bleu Graduate', 'French Pastry Master', 'Cookbook Author'],
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'
    }
  ]

  const stats = [
    { label: 'Uzman Eğitmen', value: '12+', icon: ChefHat },
    { label: 'Mezun Öğrenci', value: '2000+', icon: Users },
    { label: 'Yıl Deneyim', value: '50+', icon: Award },
    { label: 'Ortalama Puan', value: '4.9', icon: Star }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-amber-50 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <div className="bg-gradient-to-r from-pink-500 to-amber-500 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
            <ChefHat className="h-10 w-10 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-pink-600 to-amber-600 bg-clip-text text-transparent mb-4">
            Uzman Eğitmen Kadromuz
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Alanında uzman, deneyimli ve tutkulu eğitmenlerimizle pastacılık yolculuğunuza başlayın
          </p>
        </motion.div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16"
        >
          {stats.map((stat, index) => (
            <Card key={index} className="text-center">
              <CardContent className="p-6">
                <div className="bg-gradient-to-r from-pink-500 to-amber-500 w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="h-6 w-6 text-white" />
                </div>
                <div className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </CardContent>
            </Card>
          ))}
        </motion.div>

        {/* Instructors Grid */}
        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {instructors.map((instructor, index) => (
            <motion.div
              key={instructor.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 + 0.2 }}
            >
              <Card className="overflow-hidden hover:shadow-xl transition-all duration-300">
                <div className="relative h-48">
                  <Image
                    src={instructor.image}
                    alt={instructor.name}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute top-4 right-4">
                    <Badge className="bg-white/90 text-black">
                      <Star className="h-3 w-3 mr-1 fill-yellow-400 text-yellow-400" />
                      {instructor.rating}
                    </Badge>
                  </div>
                </div>
                
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-1">{instructor.name}</h3>
                      <p className="text-pink-600 font-medium">{instructor.title}</p>
                    </div>
                    <div className="text-right text-sm text-gray-600">
                      <div className="flex items-center mb-1">
                        <Calendar className="h-3 w-3 mr-1" />
                        {instructor.experience}
                      </div>
                      <div className="flex items-center">
                        <MapPin className="h-3 w-3 mr-1" />
                        {instructor.location}
                      </div>
                    </div>
                  </div>

                  <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                    {instructor.bio}
                  </p>

                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div>
                      <div className="text-sm text-gray-500 mb-1">Uzmanlık</div>
                      <div className="font-medium text-gray-900">{instructor.specialty}</div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-500 mb-1">Öğrenci Sayısı</div>
                      <div className="font-medium text-gray-900">{instructor.students}</div>
                    </div>
                  </div>

                  <div className="mb-4">
                    <div className="text-sm text-gray-500 mb-2">Verdiği Kurslar</div>
                    <div className="flex flex-wrap gap-2">
                      {instructor.courses.map((course, idx) => (
                        <Badge key={idx} variant="outline" className="text-xs">
                          {course}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="mb-4">
                    <div className="text-sm text-gray-500 mb-2">Başarıları</div>
                    <ul className="text-xs text-gray-600 space-y-1">
                      {instructor.achievements.map((achievement, idx) => (
                        <li key={idx} className="flex items-center">
                          <Award className="h-3 w-3 mr-2 text-amber-500" />
                          {achievement}
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="text-center bg-gradient-to-r from-pink-500 to-amber-500 rounded-2xl p-8 text-white"
        >
          <h2 className="text-3xl font-bold mb-4">Eğitmenlerimizle Tanışın</h2>
          <p className="text-lg mb-6 opacity-90">
            Uzman eğitmenlerimizden birebir eğitim alarak pastacılık kariyerinizi başlatın
          </p>
          <Button size="lg" variant="secondary" asChild>
            <Link href="/courses">Kurslara Göz At</Link>
          </Button>
        </motion.div>
      </div>
    </div>
  )
}