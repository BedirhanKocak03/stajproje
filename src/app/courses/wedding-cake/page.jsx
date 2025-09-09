'use client'

import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Clock, Users, Star, Award, Heart, Crown, Sparkles } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'

export default function WeddingCakePage() {
  const courseFeatures = [
    'Çok katlı pasta yapım teknikleri',
    'Fondant ve gum paste sanatı',
    'Fresh flower dekorasyonu',
    'Tier assembly teknikleri',
    'Transport ve setup',
    'Fiyatlandırma stratejileri'
  ]

  const modules = [
    {
      title: 'Modül 1: Yapısal Temel',
      duration: '6 saat',
      topics: ['Support systems', 'Dowel placement', 'Tier calculations', 'Foundation layers']
    },
    {
      title: 'Modül 2: Elegant Kaplamalar',
      duration: '8 saat',
      topics: ['Smooth fondant', 'Buttercream techniques', 'Ganache drip', 'Royal icing']
    },
    {
      title: 'Modül 3: Luxury Dekorasyon',
      duration: '10 saat',
      topics: ['Sugar flowers', 'Edible lace', 'Pearl work', 'Gold leaf application']
    },
    {
      title: 'Modül 4: Profesyonel İş',
      duration: '4 saat',
      topics: ['Consultation process', 'Contract writing', 'Timeline planning', 'Setup day']
    }
  ]

  const designStyles = [
    { name: 'Classic Elegant', description: 'Sade ve şık tasarımlar' },
    { name: 'Vintage Romance', description: 'Nostaljik ve romantik' },
    { name: 'Modern Minimalist', description: 'Çağdaş ve sade çizgiler' },
    { name: 'Luxury Glamour', description: 'Lüks ve gösterişli' },
    { name: 'Rustic Charm', description: 'Doğal ve samimi' },
    { name: 'Garden Party', description: 'Çiçekli ve renkli' }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-white to-gold-50 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <div className="bg-gradient-to-r from-rose-500 to-amber-500 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
            <Crown className="h-10 w-10 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-rose-600 to-amber-600 bg-clip-text text-transparent mb-4">
            Wedding Cake Design
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Hayatın en özel gününü unutulmaz kılacak düğün pastalarını tasarlamayı öğrenin
          </p>
          
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            <Badge variant="secondary" className="px-4 py-2">
              <Clock className="h-4 w-4 mr-2" />
              28 Saat
            </Badge>
            <Badge variant="secondary" className="px-4 py-2">
              <Users className="h-4 w-4 mr-2" />
              Maksimum 6 Kişi
            </Badge>
            <Badge variant="secondary" className="px-4 py-2">
              <Star className="h-4 w-4 mr-2" />
              Expert Level
            </Badge>
            <Badge variant="secondary" className="px-4 py-2">
              <Award className="h-4 w-4 mr-2" />
              Master Certificate
            </Badge>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-gradient-to-r from-rose-500 to-amber-500 hover:from-rose-600 hover:to-amber-600">
              Master Ol - ₺5.999
            </Button>
            <Button variant="outline" size="lg">
              Portfolio İncele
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
                src="https://images.unsplash.com/photo-1464207687429-7505649dae38?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                alt="Wedding Cake Design"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              <div className="absolute bottom-4 left-4 text-white">
                <h3 className="text-2xl font-bold">Düğün Pastası Sanatı</h3>
                <p className="text-lg">Her çiftin hayali</p>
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
                  <CardTitle>Wedding Cake Mastery</CardTitle>
                </CardHeader>
                <CardContent className="prose prose-gray max-w-none">
                  <p>
                    Düğün pastası tasarımı, pastacılık sanatının en prestijli alanlarından biridir. 
                    Bu kapsamlı kurs ile, çiftlerin en özel günlerinde göz kamaştıracak, 
                    profesyonel standartlarda düğün pastaladı nasıl yapacağınızı öğreneceksiniz.
                  </p>
                  <p>
                    Struktural mühendislikten artistik dekorasyona, müşteri konsültasyonundan 
                    kurulum gününe kadar düğün pastası işinin her yönünü detaylarıyla işleyeceğiz. 
                    Bu alanda uzmanlaşarak yüksek gelir elde edebilirsiniz.
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            {/* Expert Prerequisites */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
            >
              <Card className="border-rose-200 bg-rose-50">
                <CardHeader>
                  <CardTitle className="text-rose-800 flex items-center">
                    <Crown className="h-5 w-5 mr-2" />
                    Master Level Gereksinimleri
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-rose-700">
                    <li>• En az 2 yıl profesyonel pastacılık deneyimi</li>
                    <li>• İleri seviye fondant çalışma bilgisi</li>
                    <li>• Çok katlı pasta yapım deneyimi</li>
                    <li>• Dekorasyon teknikleri konusunda uzmanlık</li>
                    <li>• Müşteri hizmetleri deneyimi (tercihen)</li>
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
                  <CardTitle>Uzmanlaşma Modülleri</CardTitle>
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
                              <Sparkles className="w-3 h-3 text-rose-400 mr-2 flex-shrink-0" />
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

            {/* Design Styles */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle>Öğreneceğiniz Tasarım Stilleri</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-4">
                    {designStyles.map((style, index) => (
                      <div key={index} className="bg-gradient-to-br from-rose-100 to-amber-100 p-4 rounded-lg">
                        <h4 className="font-semibold text-rose-800 mb-1">{style.name}</h4>
                        <p className="text-sm text-gray-600">{style.description}</p>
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
                  <CardTitle>Master Skills</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {courseFeatures.map((feature, index) => (
                      <li key={index} className="flex items-start">
                        <div className="w-2 h-2 bg-gradient-to-r from-rose-500 to-amber-500 rounded-full mt-2 mr-3 flex-shrink-0" />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>

            {/* Master Instructor */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle>Master Instructor</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center">
                    <div className="w-16 h-16 bg-gradient-to-r from-rose-500 to-amber-500 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Crown className="h-8 w-8 text-white" />
                    </div>
                    <h4 className="font-semibold">Master Chef Victoria</h4>
                    <p className="text-sm text-gray-600 mb-4">
                      Royal Wedding Cake Specialist
                    </p>
                    <p className="text-xs text-gray-500">
                      30+ yıl deneyim, kraliyet düğünleri dahil 500+ düğün pastası tasarımcısı. 
                      Uluslararası cake show'ların jüri üyesi.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Business Opportunities */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 }}
            >
              <Card className="bg-gradient-to-br from-rose-50 to-amber-50">
                <CardHeader>
                  <CardTitle className="text-center flex items-center justify-center">
                    <Heart className="h-5 w-5 mr-2 text-rose-500" />
                    Gelir Potansiyeli
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <div className="space-y-3 mb-4">
                    <div className="bg-white/80 rounded-lg p-3">
                      <div className="text-2xl font-bold text-rose-600">₺3.000 - ₺15.000</div>
                      <div className="text-sm text-gray-600">Pasta başına gelir</div>
                    </div>
                    <div className="bg-white/80 rounded-lg p-3">
                      <div className="text-2xl font-bold text-amber-600">₺50.000+</div>
                      <div className="text-sm text-gray-600">Aylık potansiyel</div>
                    </div>
                  </div>
                  <Button asChild className="w-full bg-gradient-to-r from-rose-500 to-amber-500">
                    <Link href="/auth/signup">Master Olmaya Başla</Link>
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