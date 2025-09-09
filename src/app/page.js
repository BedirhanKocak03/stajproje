'use client'

import { memo } from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import Link from 'next/link'
import Image from 'next/image'
import { ChefHat, Clock, Users, Star, ArrowRight, Award, BookOpen, Calendar } from 'lucide-react'
import { HeroSection } from '@/components/home/HeroSection'
import { FeaturedCourses } from '@/components/home/FeaturedCourses'
import { StatsSection } from '@/components/home/StatsSection'
import { TestimonialsSection } from '@/components/home/TestimonialsSection'
import { OptimizedMotion } from '@/components/ui/optimized'

// Optimized Why Choose Us section
const WhyChooseUsSection = memo(function WhyChooseUsSection() {
  const features = [
    {
      icon: ChefHat,
      title: 'Uzman Eğitmenler',
      description: 'Alanlarında deneyimli, profesyonel pastry şefleri tarafından verilen eğitimler.'
    },
    {
      icon: BookOpen,
      title: 'Kapsamlı Müfredat',
      description: 'Temellerden ileri seviyeye kadar her seviyede kapsamlı ders içeriği.'
    },
    {
      icon: Users,
      title: 'Küçük Sınıflar',
      description: 'Her öğrenciye özel ilgi gösterebilmek için sınırlandırılmış kontenjan.'
    },
    {
      icon: Award,
      title: 'Sertifikasyon',
      description: 'Kurs tamamlama sertifikası ile profesyonel kariyerinizi destekleyin.'
    },
    {
      icon: Clock,
      title: 'Esnek Saatler',
      description: 'Yaşamınıza uygun esnek ders saatleri ve online seçenekler.'
    },
    {
      icon: Calendar,
      title: 'Uygulamalı Eğitim',
      description: 'Teorik bilgileri pratikte uygulayabileṉz atölye dersler.'
    }
  ]

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <OptimizedMotion className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Neden Bizi Seçmelisiniz?
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Pastacılık alanında kendinizi geliştirmek için ihtiyacınız olan her şeyi sunuyoruz.
          </p>
        </OptimizedMotion>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <OptimizedMotion key={feature.title} delay={index * 0.1}>
              <Card className="text-center hover:shadow-lg transition-shadow duration-300 h-full">
                <CardHeader>
                  <div className="mx-auto bg-gradient-to-r from-pink-500 to-amber-500 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                    <feature.icon className="h-6 w-6 text-white" />
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-600">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            </OptimizedMotion>
          ))}
        </div>
      </div>
    </section>
  )
})

export default function Home() {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <FeaturedCourses />
      <StatsSection />
      <TestimonialsSection />
      <WhyChooseUsSection />
      
      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-pink-500 to-amber-500">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <OptimizedMotion>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
              Pastacılık Yolculuğunuza Bugün Başlayın!
            </h2>
            <p className="text-xl text-pink-100 mb-8 max-w-2xl mx-auto">
              Profesyonel eğitmenlerimizden öğrenin, sertifikanızı alın ve hayalinizdeki pastacılık kariyerinizi başlatın.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild className="bg-white text-pink-600 hover:bg-gray-100">
                <Link href="/courses">
                  Kursları İncele
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="border-white text-white hover:bg-white hover:text-pink-600">
                <Link href="/contact">
                  Bize Ulaşın
                </Link>
              </Button>
            </div>
          </OptimizedMotion>
        </div>
      </section>
    </div>
  )
}
