'use client'

import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { 
  HelpCircle, 
  Search, 
  MessageCircle, 
  Phone, 
  Mail, 
  BookOpen, 
  Video, 
  Users,
  Clock,
  CheckCircle,
  ArrowRight,
  Headphones
} from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'
import { toast } from 'sonner'

export default function HelpPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState(null)

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      toast.info(`"${searchQuery}" için arama yapılıyor...`)
      // Here you would implement actual search functionality
    }
  }

  const handleContactSubmit = async (e) => {
    e.preventDefault()
    if (!contactForm.name || !contactForm.email || !contactForm.message) {
      toast.error('Lütfen zorunlu alanları doldurun')
      return
    }

    setIsSubmitting(true)
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000))
      toast.success('Mesajınız başarıyla gönderildi! En kısa sürede dönüş yapacağız.')
      setContactForm({ name: '', email: '', subject: '', message: '' })
    } catch (error) {
      toast.error('Mesaj gönderilirken bir hata oluştu')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleCategoryClick = (category) => {
    setSelectedCategory(category)
    toast.info(`${category.title} kategorisi açılıyor...`)
  }

  const handleContactOption = (option) => {
    switch (option.title) {
      case 'Canlı Destek':
        toast.info('Canlı destek sistemi açılıyor...')
        // Here you would open live chat widget
        break
      case 'Telefon Desteği':
        window.open('tel:+902125550123')
        break
      case 'E-posta Desteği':
        window.open('mailto:destek@pastaciliakademisi.com')
        break
    }
  }
  const helpCategories = [
    {
      title: 'Kurs Kayıtları',
      description: 'Kayıt işlemleri ve ödeme konuları',
      icon: BookOpen,
      articles: 12,
      color: 'from-blue-500 to-blue-600'
    },
    {
      title: 'Teknik Destek',
      description: 'Platform kullanımı ve teknik problemler',
      icon: Video,
      articles: 8,
      color: 'from-green-500 to-green-600'
    },
    {
      title: 'Kurs İçerikleri',
      description: 'Ders materyalleri ve ödevler',
      icon: Users,
      articles: 15,
      color: 'from-purple-500 to-purple-600'
    },
    {
      title: 'Sertifikalar',
      description: 'Sertifika alma ve doğrulama',
      icon: CheckCircle,
      articles: 6,
      color: 'from-pink-500 to-pink-600'
    }
  ]

  const popularArticles = [
    {
      title: 'Kursa nasıl kayıt olabilirim?',
      category: 'Kayıt',
      views: '2.5K',
      helpful: 95
    },
    {
      title: 'Canlı derslere katılamadım, kayıtları nereden izleyebilirim?',
      category: 'Kurs İçeriği',
      views: '1.8K',
      helpful: 92
    },
    {
      title: 'Ödeme yapmada sorun yaşıyorum',
      category: 'Ödeme',
      views: '1.2K',
      helpful: 88
    },
    {
      title: 'Sertifikamı nasıl indirebilirim?',
      category: 'Sertifika',
      views: '980',
      helpful: 94
    },
    {
      title: 'Mobil uygulamayı nasıl kullanırım?',
      category: 'Teknik',
      views: '750',
      helpful: 90
    }
  ]

  const contactOptions = [
    {
      title: 'Canlı Destek',
      description: 'Anlık yardım almak için',
      icon: MessageCircle,
      action: 'Sohbet Başlat',
      available: true,
      color: 'bg-green-500'
    },
    {
      title: 'Telefon Desteği',
      description: '+90 212 555 0123',
      icon: Phone,
      action: 'Ara',
      available: true,
      color: 'bg-blue-500'
    },
    {
      title: 'E-posta Desteği',
      description: 'destek@pastaciliakademisi.com',
      icon: Mail,
      action: 'E-posta Gönder',
      available: true,
      color: 'bg-purple-500'
    }
  ]

  const supportHours = [
    { day: 'Pazartesi - Cuma', hours: '09:00 - 18:00' },
    { day: 'Cumartesi', hours: '10:00 - 16:00' },
    { day: 'Pazar', hours: 'Kapalı' }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <div className="bg-gradient-to-r from-blue-500 to-purple-500 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
            <HelpCircle className="h-10 w-10 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
            Yardım Merkezi
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Size nasıl yardımcı olabiliriz? Aradığınız cevabı bulun veya bizimle iletişime geçin
          </p>
          
          {/* Search Bar */}
          <form onSubmit={handleSearch} className="max-w-2xl mx-auto relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
            <Input 
              type="text"
              placeholder="Sorularınızı buraya yazın..."
              className="pl-12 pr-4 py-4 text-lg"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <Button type="submit" className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-gradient-to-r from-blue-500 to-purple-500">
              Ara
            </Button>
          </form>
        </motion.div>

        {/* Help Categories */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
        >
          {helpCategories.map((category, index) => (
            <Card key={index} className="hover:shadow-lg transition-all duration-300 cursor-pointer group" onClick={() => handleCategoryClick(category)}>
              <CardContent className="p-6 text-center">
                <div className={`bg-gradient-to-r ${category.color} w-16 h-16 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform`}>
                  <category.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="font-bold text-lg mb-2">{category.title}</h3>
                <p className="text-gray-600 text-sm mb-3">{category.description}</p>
                <Badge variant="outline" className="mb-3">
                  {category.articles} makale
                </Badge>
                <div className="flex items-center justify-center text-blue-600 text-sm font-medium group-hover:text-purple-600">
                  Keşfet <ArrowRight className="h-4 w-4 ml-1" />
                </div>
              </CardContent>
            </Card>
          ))}
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-12">
          
          {/* Popular Articles */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <BookOpen className="h-6 w-6 mr-2 text-blue-500" />
                    Popüler Sorular
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {popularArticles.map((article, index) => (
                      <div key={index} className="p-4 border border-gray-200 rounded-lg hover:border-blue-300 transition-colors cursor-pointer" onClick={() => toast.info(`"${article.title}" makalesini açıyor...`)}>
                        <div className="flex justify-between items-start mb-2">
                          <h4 className="font-medium text-gray-900 hover:text-blue-600">{article.title}</h4>
                          <Badge variant="outline" className="text-xs">
                            {article.category}
                          </Badge>
                        </div>
                        <div className="flex items-center space-x-4 text-sm text-gray-500">
                          <span>{article.views} görüntülenme</span>
                          <span>%{article.helpful} yararlı</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mt-8"
            >
              <Card>
                <CardHeader>
                  <CardTitle>Sorunuz mu var?</CardTitle>
                  <p className="text-gray-600">Bizimle iletişime geçin, size yardımcı olalım</p>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleContactSubmit} className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                      <Input 
                        type="text" 
                        placeholder="Adınız" 
                        value={contactForm.name}
                        onChange={(e) => setContactForm({...contactForm, name: e.target.value})}
                        required
                      />
                      <Input 
                        type="email" 
                        placeholder="E-posta adresiniz" 
                        value={contactForm.email}
                        onChange={(e) => setContactForm({...contactForm, email: e.target.value})}
                        required
                      />
                    </div>
                    <Input 
                      type="text" 
                      placeholder="Konu" 
                      value={contactForm.subject}
                      onChange={(e) => setContactForm({...contactForm, subject: e.target.value})}
                    />
                    <Textarea 
                      placeholder="Mesajınızı buraya yazın..."
                      rows={4}
                      value={contactForm.message}
                      onChange={(e) => setContactForm({...contactForm, message: e.target.value})}
                      required
                    />
                    <Button 
                      type="submit" 
                      className="w-full bg-gradient-to-r from-blue-500 to-purple-500"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? 'Gönderiliyor...' : 'Mesaj Gönder'}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            
            {/* Contact Options */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Headphones className="h-5 w-5 mr-2 text-blue-500" />
                    İletişim Seçenekleri
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {contactOptions.map((option, index) => (
                      <div key={index} className="p-4 border border-gray-200 rounded-lg">
                        <div className="flex items-center space-x-3 mb-2">
                          <div className={`${option.color} w-8 h-8 rounded-lg flex items-center justify-center`}>
                            <option.icon className="h-4 w-4 text-white" />
                          </div>
                          <div>
                            <h4 className="font-medium">{option.title}</h4>
                            <p className="text-sm text-gray-600">{option.description}</p>
                          </div>
                        </div>
                        <Button variant="outline" size="sm" className="w-full" onClick={() => handleContactOption(option)}>
                          {option.action}
                        </Button>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Support Hours */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Clock className="h-5 w-5 mr-2 text-green-500" />
                    Destek Saatleri
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {supportHours.map((schedule, index) => (
                      <div key={index} className="flex justify-between items-center">
                        <span className="text-sm font-medium">{schedule.day}</span>
                        <span className="text-sm text-gray-600">{schedule.hours}</span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 p-3 bg-green-50 rounded-lg">
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="text-sm font-medium text-green-700">Şu anda online</span>
                    </div>
                    <p className="text-xs text-green-600 mt-1">Ortalama yanıt süresi: 2 dakika</p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Quick Links */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle>Hızlı Erişim</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    <li>
                      <Link href="/faq" className="text-sm text-blue-600 hover:text-purple-600 transition-colors">
                        Sık Sorulan Sorular
                      </Link>
                    </li>
                    <li>
                      <Link href="/terms" className="text-sm text-blue-600 hover:text-purple-600 transition-colors">
                        Kullanım Şartları
                      </Link>
                    </li>
                    <li>
                      <Link href="/privacy" className="text-sm text-blue-600 hover:text-purple-600 transition-colors">
                        Gizlilik Politikası
                      </Link>
                    </li>
                    <li>
                      <Link href="/courses" className="text-sm text-blue-600 hover:text-purple-600 transition-colors">
                        Kurs Kataloğu
                      </Link>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}