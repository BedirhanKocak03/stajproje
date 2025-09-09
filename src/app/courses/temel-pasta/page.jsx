'use client'

import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Clock, Users, Star, Award, ChefHat } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'

export default function TemelPastaPage() {
  const courseFeatures = [
    'Temel pasta hamuru teknikleri',
    'Krema ve ganaj hazırlama',
    'Dekorasyon temel bilgileri',
    'Hijyen ve güvenlik kuralları',
    'Pratik uygulamalar',
    'Sertifika programı'
  ]

  const modules = [
    {
      title: 'Modül 1: Temel Bilgiler',
      duration: '2 saat',
      topics: ['Pastacılık tarihçesi', 'Temel malzemeler', 'Ekipman tanıtımı']
    },
    {
      title: 'Modül 2: Hamur Teknikleri',
      duration: '4 saat',
      topics: ['Pandispanya', 'Kek hamurları', 'Tart hamuru']
    },
    {
      title: 'Modül 3: Kremalar',
      duration: '3 saat',
      topics: ['Tereyağı kreması', 'Ganaj', 'Pastry cream']
    },
    {
      title: 'Modül 4: Dekorasyon',
      duration: '3 saat',
      topics: ['Temel süsleme', 'Krema aplikasyonu', 'Meyve dekorasyonu']
    }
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
            Temel Pasta Yapımı Kursu
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Pastacılık dünyasına ilk adımınızı atmak için tasarlanmış kapsamlı eğitim programı
          </p>
          
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            <Badge variant="secondary" className="px-4 py-2">
              <Clock className="h-4 w-4 mr-2" />
              12 Saat
            </Badge>
            <Badge variant="secondary" className="px-4 py-2">
              <Users className="h-4 w-4 mr-2" />
              Maksimum 15 Kişi
            </Badge>
            <Badge variant="secondary" className="px-4 py-2">
              <Star className="h-4 w-4 mr-2" />
              Başlangıç Seviyesi
            </Badge>
            <Badge variant="secondary" className="px-4 py-2">
              <Award className="h-4 w-4 mr-2" />
              Sertifikalı
            </Badge>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-gradient-to-r from-pink-500 to-amber-500 hover:from-pink-600 hover:to-amber-600">
              Kursa Kayıt Ol - ₺1.299
            </Button>
            <Button variant="outline" size="lg">
              Ücretsiz Demo İzle
            </Button>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-12">
          
          {/* Course Content */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Course Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="relative h-64 md:h-80 rounded-xl overflow-hidden"
            >
              <Image
                src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                alt="Temel Pasta Yapımı"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              <div className="absolute bottom-4 left-4 text-white">
                <h3 className="text-2xl font-bold">Pastacılığa Başlangıç</h3>
                <p className="text-lg">Temel teknikleri öğrenin</p>
              </div>
            </motion.div>

            {/* Course Description */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle>Kurs Hakkında</CardTitle>
                </CardHeader>
                <CardContent className="prose prose-gray max-w-none">
                  <p>
                    Bu kurs, pastacılık dünyasına yeni adım atacak kişiler için özel olarak tasarlanmıştır. 
                    Temel pasta yapım tekniklerinden başlayarak, krema hazırlama, dekorasyon ve sunum 
                    tekniklerine kadar geniş bir yelpazede eğitim alacaksınız.
                  </p>
                  <p>
                    Deneyimli eğitmenlerimiz eşliğinde, teorik bilgileri pratikle birleştirerek 
                    öğreneceksiniz. Kurs sonunda kendi pastalarınızı yapabilecek seviyeye geleceksiniz.
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            {/* Course Modules */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle>Kurs Modülleri</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {modules.map((module, index) => (
                      <div key={index} className="border border-gray-200 rounded-lg p-4">
                        <div className="flex justify-between items-start mb-2">
                          <h4 className="font-semibold text-lg">{module.title}</h4>
                          <Badge variant="outline">{module.duration}</Badge>
                        </div>
                        <ul className="text-sm text-gray-600 space-y-1">
                          {module.topics.map((topic, topicIndex) => (
                            <li key={topicIndex} className="flex items-center">
                              <div className="w-2 h-2 bg-pink-400 rounded-full mr-2" />
                              {topic}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            
            {/* Course Features */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle>Kurs İçeriği</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {courseFeatures.map((feature, index) => (
                      <li key={index} className="flex items-start">
                        <div className="w-2 h-2 bg-gradient-to-r from-pink-500 to-amber-500 rounded-full mt-2 mr-3 flex-shrink-0" />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>

            {/* Instructor Info */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle>Eğitmen</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center">
                    <div className="w-16 h-16 bg-gradient-to-r from-pink-500 to-amber-500 rounded-full flex items-center justify-center mx-auto mb-4">
                      <ChefHat className="h-8 w-8 text-white" />
                    </div>
                    <h4 className="font-semibold">Chef Maria Rossi</h4>
                    <p className="text-sm text-gray-600 mb-4">
                      15+ yıl deneyimli pastane şefi
                    </p>
                    <p className="text-xs text-gray-500">
                      Avrupa'da eğitim almış, ödüllü pastane şefi. 
                      Binlerce öğrenciye pastacılık eğitimi vermiştir.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* CTA Card */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 }}
            >
              <Card className="bg-gradient-to-br from-pink-50 to-amber-50">
                <CardContent className="p-6 text-center">
                  <h4 className="font-semibold mb-2">Hemen Başlayın!</h4>
                  <p className="text-sm text-gray-600 mb-4">
                    Pastacılık yolculuğunuza bugün başlayın
                  </p>
                  <Button asChild className="w-full bg-gradient-to-r from-pink-500 to-amber-500">
                    <Link href="/auth/signup">Kayıt Ol</Link>
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}