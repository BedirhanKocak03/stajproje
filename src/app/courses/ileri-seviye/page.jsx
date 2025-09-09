'use client'

import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Clock, Users, Star, Award, ChefHat, Trophy } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'

export default function IleriSeviyePage() {
  const courseFeatures = [
    'İleri seviye pasta teknikleri',
    'Profesyonel dekorasyon sanatı',
    'Özel günler için pasta tasarımları',
    'Çikolata çalışma teknikleri',
    'Fondant ve marzipan kullanımı',
    'İş kurma rehberi'
  ]

  const modules = [
    {
      title: 'Modül 1: İleri Hamur Teknikleri',
      duration: '6 saat',
      topics: ['Choux hamuru', 'Puff pastry', 'Laminated doughs', 'Sourdough uygulamaları']
    },
    {
      title: 'Modül 2: Profesyonel Kremalama',
      duration: '5 saat',
      topics: ['Swiss meringue', 'Italian buttercream', 'Mirror glaze', 'Tempered chocolate']
    },
    {
      title: 'Modül 3: Artistik Dekorasyon',
      duration: '8 saat',
      topics: ['Sugar art', 'Gum paste flowers', 'Piping techniques', '3D pasta tasarımı']
    },
    {
      title: 'Modül 4: İş Geliştirme',
      duration: '3 saat',
      topics: ['Maliyet hesaplama', 'Müşteri ilişkileri', 'Pazarlama stratejileri', 'Yasal gereklilikler']
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <div className="bg-gradient-to-r from-purple-500 to-pink-500 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
            <Trophy className="h-10 w-10 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-4">
            İleri Seviye Pastacılık
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Profesyonel pastane kalitesinde çalışmalar için ileri düzey teknikler
          </p>
          
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            <Badge variant="secondary" className="px-4 py-2">
              <Clock className="h-4 w-4 mr-2" />
              22 Saat
            </Badge>
            <Badge variant="secondary" className="px-4 py-2">
              <Users className="h-4 w-4 mr-2" />
              Maksimum 8 Kişi
            </Badge>
            <Badge variant="secondary" className="px-4 py-2">
              <Star className="h-4 w-4 mr-2" />
              İleri Seviye
            </Badge>
            <Badge variant="secondary" className="px-4 py-2">
              <Award className="h-4 w-4 mr-2" />
              Profesyonel Sertifika
            </Badge>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600">
              Kursa Kayıt Ol - ₺3.499
            </Button>
            <Button variant="outline" size="lg">
              Detaylı Bilgi Al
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
                src="https://images.unsplash.com/photo-1565958011703-44f9829ba187?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                alt="İleri Seviye Pastacılık"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              <div className="absolute bottom-4 left-4 text-white">
                <h3 className="text-2xl font-bold">Profesyonel Teknikler</h3>
                <p className="text-lg">Ustalaşmaya doğru</p>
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
                    Bu kurs, pastacılık alanında uzmanlaşmak isteyen ve temel bilgilere sahip kişiler için 
                    tasarlanmıştır. Profesyonel pastanelerde kullanılan ileri düzey teknikleri öğrenerek, 
                    sanat eseri niteliğinde pastalar yapabileceksiniz.
                  </p>
                  <p>
                    Çikolata tempresi, fondant çalışmaları, şeker sanatı ve 3D pasta tasarımı gibi konularda 
                    derinlemesine eğitim alacaksınız. Aynı zamanda kendi işinizi kurma konusunda da rehberlik 
                    edileceksiniz.
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            {/* Prerequisites */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
            >
              <Card className="border-amber-200 bg-amber-50">
                <CardHeader>
                  <CardTitle className="text-amber-800">Ön Koşullar</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-amber-700">
                    <li>• Temel pasta yapım bilgisi</li>
                    <li>• En az 6 ay pastacılık deneyimi</li>
                    <li>• Temel dekorasyon tekniklerini bilmek</li>
                    <li>• Pasta ekipmanları hakkında bilgi sahibi olmak</li>
                  </ul>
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
                              <div className="w-2 h-2 bg-purple-400 rounded-full mr-2" />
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
                  <CardTitle>Ne Öğreneceksiniz?</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {courseFeatures.map((feature, index) => (
                      <li key={index} className="flex items-start">
                        <div className="w-2 h-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mt-2 mr-3 flex-shrink-0" />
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
                  <CardTitle>Master Eğitmen</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center">
                    <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Trophy className="h-8 w-8 text-white" />
                    </div>
                    <h4 className="font-semibold">Master Chef Alessandro</h4>
                    <p className="text-sm text-gray-600 mb-4">
                      Uluslararası ödüllü pastane şefi
                    </p>
                    <p className="text-xs text-gray-500">
                      Dünya çapında 25+ yıl deneyim, birçok uluslararası yarışma kazananı. 
                      Pastacılık sanatında dünya standartlarında eğitim veriyor.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Career Opportunities */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 }}
            >
              <Card className="bg-gradient-to-br from-purple-50 to-pink-50">
                <CardHeader>
                  <CardTitle className="text-center">Kariyer Fırsatları</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <p className="text-sm text-gray-600 mb-4">
                    Bu kurs sonunda profesyonel pastane açabilir, 
                    lüks otel mutfaklarında çalışabilir veya özel etkinlikler için 
                    pasta tasarımcısı olabilirsiniz.
                  </p>
                  <Button asChild className="w-full bg-gradient-to-r from-purple-500 to-pink-500">
                    <Link href="/auth/signup">Profesyonel Ol</Link>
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