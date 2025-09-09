'use client'

import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ChefHat, Users, Award, BookOpen, Heart, Star, Target } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'

export default function AboutPage() {
  const features = [
    {
      icon: <ChefHat className="h-8 w-8" />,
      title: "Uzman Eğitmenler",
      description: "Alanında uzman, deneyimli pastry şeflerinden öğrenin"
    },
    {
      icon: <BookOpen className="h-8 w-8" />,
      title: "Kapsamlı Müfredat",
      description: "Temelden ileri seviyeye kadar detaylı eğitim programları"
    },
    {
      icon: <Award className="h-8 w-8" />,
      title: "Sertifikalı Eğitim",
      description: "Kurs sonunda geçerli sertifika alın ve kariyerinizi ilerletin"
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: "Küçük Sınıflar",
      description: "Maksimum 12 kişilik sınıflarla kişiselleştirilmiş eğitim"
    },
    {
      icon: <Heart className="h-8 w-8" />,
      title: "Tutkulu Yaklaşım",
      description: "Pastacılık sanatına olan tutkumuzu sizinle paylaşıyoruz"
    },
    {
      icon: <Target className="h-8 w-8" />,
      title: "Hedef Odaklı",
      description: "Kariyerinizde somut ilerlemeler kaydetmeniz için odaklanıyoruz"
    }
  ]

  const team = [
    {
      name: "Chef Isabella Rodriguez",
      role: "Kurucu & Baş Eğitmen",
      experience: "15+ yıl deneyim",
      image: "https://images.unsplash.com/photo-1594824388862-a343bb81b150?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      description: "Paris Le Cordon Bleu mezunu, dünya çapında tanınan pastry şefi"
    },
    {
      name: "Chef Marco Antonelli",
      role: "İtalyan Pasta Uzmanı",
      experience: "12+ yıl deneyim",
      image: "https://images.unsplash.com/photo-1583394838336-acd977736f90?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      description: "İtalya'dan gelen geleneksel pasta tekniklerinin ustası"
    },
    {
      name: "Chef Ayşe Yılmaz",
      role: "Türk Tatlıları Uzmanı",
      experience: "10+ yıl deneyim",
      image: "https://images.unsplash.com/photo-1551836022-deb4988cc6c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      description: "Geleneksel Türk tatlıları ve modern yorumları konusunda uzman"
    }
  ]

  const stats = [
    { number: "2000+", label: "Mezun Öğrenci" },
    { number: "15+", label: "Uzman Eğitmen" },
    { number: "50+", label: "Farklı Kurs" },
    { number: "98%", label: "Memnuniyet Oranı" }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-amber-50 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
            Hakkımızda
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            2015 yılından bu yana, pastacılık sanatını öğretme konusunda tutkulu bir ekip olarak, 
            binlerce öğrencinin hayallerini gerçekleştirmesine yardımcı olduk.
          </p>
          <div className="relative mx-auto max-w-4xl">
            <Image
              src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
              alt="Pastacılık Akademisi"
              width={1200}
              height={600}
              className="rounded-2xl shadow-2xl"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent rounded-2xl"></div>
          </div>
        </motion.div>

        {/* Mission & Vision */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <Card className="bg-white/70 backdrop-blur-sm border-0 shadow-lg h-full">
              <CardHeader className="">
                <CardTitle className="text-2xl font-bold text-gray-900 mb-4">
                  Misyonumuz
                </CardTitle>
              </CardHeader>
              <CardContent className="">
                <p className="text-gray-600 leading-relaxed">
                  Pastacılık sanatının inceliklerini öğreterek, öğrencilerimizin hem hobilerini 
                  geliştirmelerine hem de profesyonel kariyerler yapmalarına destek olmak. 
                  Her seviyeden öğrenciye kaliteli, pratik odaklı eğitim sunarak pastacılık 
                  dünyasına değer katmak.
                </p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <Card className="bg-white/70 backdrop-blur-sm border-0 shadow-lg h-full">
              <CardHeader className="">
                <CardTitle className="text-2xl font-bold text-gray-900 mb-4">
                  Vizyonumuz
                </CardTitle>
              </CardHeader>
              <CardContent className="">
                <p className="text-gray-600 leading-relaxed">
                  Türkiye'nin en prestijli pastacılık eğitim merkezi olmak ve uluslararası 
                  standartlarda eğitim vererek sektöre nitelikli pastry şefleri kazandırmak. 
                  Geleneksel ve modern teknikleri harmanlayarak pastacılık sanatını 
                  geleceğe taşımak.
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Features */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
            Neden Bizi Seçmelisiniz?
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="bg-white/70 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300 h-full">
                  <CardContent className="p-6 text-center">
                    <div className="bg-gradient-to-r from-pink-500 to-amber-500 w-16 h-16 rounded-full flex items-center justify-center text-white mx-auto mb-4">
                      {feature.icon}
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="bg-gradient-to-r from-pink-500 to-amber-500 rounded-2xl p-8 text-white">
            <h2 className="text-3xl font-bold text-center mb-8">
              Rakamlarla Akademimiz
            </h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 }}
                  className="text-center"
                >
                  <div className="text-4xl font-bold mb-2">{stat.number}</div>
                  <div className="text-pink-100">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Team */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
            Eğitmen Kadromuz
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
              >
                <Card className="bg-white/70 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                  <CardContent className="p-6 text-center">
                    <div className="relative mx-auto w-32 h-32 mb-4">
                      <Image
                        src={member.image}
                        alt={member.name}
                        fill
                        className="rounded-full object-cover"
                      />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-1">
                      {member.name}
                    </h3>
                    <p className="text-pink-600 font-medium mb-1">
                      {member.role}
                    </p>
                    <p className="text-sm text-amber-600 mb-3">
                      {member.experience}
                    </p>
                    <p className="text-gray-600 text-sm">
                      {member.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <Card className="bg-white/70 backdrop-blur-sm border-0 shadow-lg max-w-2xl mx-auto">
            <CardContent className="p-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Hazır mısınız?
              </h2>
              <p className="text-gray-600 mb-6">
                Pastacılık yolculuğunuza bugün başlayın ve hayalinizdeki kariyere adım atın.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild className="bg-gradient-to-r from-pink-500 to-amber-500 text-white" size="lg" variant="default">
                  <Link href="/courses">
                    Kursları İncele
                  </Link>
                </Button>
                <Button variant="outline" asChild size="lg" className="">
                  <Link href="/contact">
                    İletişime Geç
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>

      </div>
    </div>
  )
}