'use client'

import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Clock, Users, Star, Award, Heart, Cake } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'

export default function CupcakePage() {
  const courseFeatures = [
    'Perfect cupcake yapım teknikleri',
    '20+ farklı krema tarifi',
    'Yaratıcı dekorasyon fikirleri',
    'Tema cupcake tasarımları',
    'Paketleme ve sunum teknikleri',
    'Online satış stratejileri'
  ]

  const modules = [
    {
      title: 'Modül 1: Mükemmel Cupcake',
      duration: '3 saat',
      topics: ['Fluffy cupcake hamuru', 'Pişirme teknikleri', 'Soğutma ve saklama']
    },
    {
      title: 'Modül 2: Krema Çeşitleri',
      duration: '4 saat',
      topics: ['Buttercream variations', 'Cream cheese frosting', 'Ganache topping']
    },
    {
      title: 'Modül 3: Dekoratif Teknikler',
      duration: '3 saat',
      topics: ['Piping teknikleri', 'Fondant süsleme', 'Edible decorations']
    },
    {
      title: 'Modül 4: Tema Tasarımları',
      duration: '2 saat',
      topics: ['Çocuk partileri', 'Düğün cupcake\'leri', 'Bayram temaları']
    }
  ]

  const themes = [
    'Unicorn Cupcakes',
    'Çikolata Lava',
    'Rainbow Swirl',
    'Düğün Elegance',
    'Çocuk Partisi',
    'Valentine Special'
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <div className="bg-gradient-to-r from-pink-500 to-purple-500 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
            <Cake className="h-10 w-10 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent mb-4">
            Cupcake Masterclass
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Minik tatlı şaheserler yaratmayı öğrenin - online ve interaktif
          </p>
          
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            <Badge variant="secondary" className="px-4 py-2">
              <Clock className="h-4 w-4 mr-2" />
              12 Saat
            </Badge>
            <Badge variant="secondary" className="px-4 py-2">
              <Users className="h-4 w-4 mr-2" />
              Sınırsız Katılım
            </Badge>
            <Badge variant="secondary" className="px-4 py-2">
              <Star className="h-4 w-4 mr-2" />
              Online Canlı
            </Badge>
            <Badge variant="secondary" className="px-4 py-2">
              <Award className="h-4 w-4 mr-2" />
              Dijital Sertifika
            </Badge>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600">
              Canlı Derse Katıl - ₺899
            </Button>
            <Button variant="outline" size="lg">
              Kayıtlı Dersleri İzle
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
                src="https://images.unsplash.com/photo-1486427944299-d1955d23e34d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                alt="Cupcake Masterclass"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              <div className="absolute bottom-4 left-4 text-white">
                <h3 className="text-2xl font-bold">Sevimli Cupcake\'ler</h3>
                <p className="text-lg">Her gün yeni bir tema</p>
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
                  <CardTitle>Online Cupcake Atölyesi</CardTitle>
                </CardHeader>
                <CardContent className="prose prose-gray max-w-none">
                  <p>
                    Evinizin konforundan çıkmadan, dünya standartlarında cupcake yapımını öğrenin. 
                    Canlı derslerimizde eğitmenimizle etkileşimli olarak her aşamayı beraber yapacak, 
                    sorularınızı anında cevaplayabileceksiniz.
                  </p>
                  <p>
                    Her hafta farklı tema ile cupcake tasarımları yaparak, yaratıcılığınızı geliştirecek 
                    ve evde pasta işi kurmaya yönelik ipuçları öğreneceksiniz.
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            {/* Online Features */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
            >
              <Card className="border-blue-200 bg-blue-50">
                <CardHeader>
                  <CardTitle className="text-blue-800">Online Ders Avantajları</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-4">
                    <ul className="space-y-2 text-blue-700">
                      <li>🏠 Kendi mutfağınızda öğrenin</li>
                      <li>📹 HD kalite canlı yayın</li>
                      <li>💬 Anlık soru-cevap</li>
                      <li>📱 Mobil uyumlu platform</li>
                    </ul>
                    <ul className="space-y-2 text-blue-700">
                      <li>⏰ Esnot ders saatleri</li>
                      <li>🔄 Dersleri tekrar izleme</li>
                      <li>👥 Online topluluk erişimi</li>
                      <li>📦 Malzeme listesi gönderimi</li>
                    </ul>
                  </div>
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
                  <CardTitle>Ders Programı</CardTitle>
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

            {/* Theme Gallery */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle>Yapacağınız Temalar</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {themes.map((theme, index) => (
                      <div key={index} className="bg-gradient-to-br from-pink-100 to-purple-100 p-3 rounded-lg text-center">
                        <Heart className="h-6 w-6 mx-auto mb-2 text-pink-500" />
                        <span className="text-sm font-medium">{theme}</span>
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
                  <CardTitle>Neler Öğreneceksiniz?</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {courseFeatures.map((feature, index) => (
                      <li key={index} className="flex items-start">
                        <div className="w-2 h-2 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full mt-2 mr-3 flex-shrink-0" />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>

            {/* Schedule */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle>Ders Programı</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">Canlı Dersler</span>
                      <span className="text-sm text-gray-600">Pazar 14:00</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">Q&A Seansları</span>
                      <span className="text-sm text-gray-600">Çarşamba 20:00</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">Kayıt Erişimi</span>
                      <span className="text-sm text-gray-600">7/24</span>
                    </div>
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
              <Card className="bg-gradient-to-br from-pink-50 to-purple-50">
                <CardContent className="p-6 text-center">
                  <Cake className="h-12 w-12 mx-auto mb-4 text-pink-500" />
                  <h4 className="font-semibold mb-2">Bu Pazar Başlıyoruz!</h4>
                  <p className="text-sm text-gray-600 mb-4">
                    İlk canlı dersimize katılın ve cupcake dünyasına adım atın
                  </p>
                  <Button asChild className="w-full bg-gradient-to-r from-pink-500 to-purple-500">
                    <Link href="/auth/signup">Hemen Katıl</Link>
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