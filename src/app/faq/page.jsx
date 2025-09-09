'use client'

import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { 
  MessageCircleQuestion, 
  Search, 
  ChevronDown, 
  ChevronUp,
  BookOpen,
  CreditCard,
  Users,
  Award,
  Smartphone,
  HelpCircle
} from 'lucide-react'
import { useState } from 'react'
import Link from 'next/link'

export default function FAQPage() {
  const [openAccordion, setOpenAccordion] = useState(null)
  const [activeCategory, setActiveCategory] = useState('all')

  const categories = [
    { id: 'all', name: 'Tümü', icon: MessageCircleQuestion, count: 24 },
    { id: 'courses', name: 'Kurslar', icon: BookOpen, count: 8 },
    { id: 'payment', name: 'Ödeme', icon: CreditCard, count: 6 },
    { id: 'technical', name: 'Teknik', icon: Smartphone, count: 5 },
    { id: 'certificates', name: 'Sertifikalar', icon: Award, count: 3 },
    { id: 'account', name: 'Hesap', icon: Users, count: 2 }
  ]

  const faqs = [
    {
      id: 1,
      category: 'courses',
      question: 'Kurslara nasıl kayıt olabilirim?',
      answer: 'Kurs sayfasından "Kayıt Ol" butonuna tıklayarak üyelik oluşturabilir ve ardından istediğiniz kursa kayıt olabilirsiniz. Ödeme işlemini tamamladıktan sonra kurs materyallerine anında erişim sağlarsınız.',
      popular: true
    },
    {
      id: 2,
      category: 'courses',
      question: 'Canlı derslere katılamadım, kayıtları izleyebilir miyim?',
      answer: 'Evet, tüm canlı dersler kayıt altına alınır ve 24 saat içinde platforma yüklenir. Kurs süresince bu kayıtlara sınırsız erişiminiz bulunur.',
      popular: true
    },
    {
      id: 3,
      category: 'payment',
      question: 'Hangi ödeme yöntemlerini kabul ediyorsunuz?',
      answer: 'Kredi kartı, banka kartı, havale/EFT ve taksitli ödeme seçeneklerini kabul ediyoruz. Ayrıca 12 aya kadar taksit imkanı sunuyoruz.',
      popular: false
    },
    {
      id: 4,
      category: 'certificates',
      question: 'Sertifika almak için ne yapmam gerekiyor?',
      answer: 'Kursun %80\'ini tamamlamanız ve final projesini başarıyla göndermeniz gerekmektedir. Bu şartları sağladıktan sonra dijital sertifikanız otomatik olarak hesabınıza yüklenir.',
      popular: true
    },
    {
      id: 5,
      category: 'technical',
      question: 'Mobil cihazımdan dersleri izleyebilir miyim?',
      answer: 'Evet, platformumuz mobil uyumludur. iOS ve Android cihazlarınızdan web tarayıcısı üzerinden tüm derslere erişebilirsiniz.',
      popular: false
    },
    {
      id: 6,
      category: 'courses',
      question: 'Kurs süresi ne kadar?',
      answer: 'Kurs süreleri değişiklik gösterir. Temel kurslar 4-6 hafta, ileri seviye kurslar 8-12 hafta sürmektedir. Her kursun detay sayfasında süre bilgisi belirtilmiştir.',
      popular: false
    },
    {
      id: 7,
      category: 'payment',
      question: 'Para iadesi alabilir miyim?',
      answer: 'İlk 7 gün içinde koşulsuz para iadesi alabilirsiniz. Bu süre sonrasında, kursun %25\'inden fazlasını tamamlamadıysanız iade talebinde bulunabilirsiniz.',
      popular: true
    },
    {
      id: 8,
      category: 'account',
      question: 'Şifremi unuttum, nasıl sıfırlayabilirim?',
      answer: 'Giriş sayfasında "Şifremi Unuttum" linkine tıklayın. E-posta adresinizi girin, size gönderilen linkle yeni şifre oluşturabilirsiniz.',
      popular: false
    },
    {
      id: 9,
      category: 'technical',
      question: 'Video kalitesi düşük, ne yapabilirim?',
      answer: 'Video oynatıcısının sağ alt köşesindeki ayarlar menüsünden kalite seçeneğini değiştirebilirsiniz. Ayrıca internet bağlantınızı kontrol etmenizi öneririz.',
      popular: false
    },
    {
      id: 10,
      category: 'courses',
      question: 'Kurs materyallerini indirebilir miyim?',
      answer: 'Evet, PDF dökümanlar, resim dosyaları ve tarifler indirilebilir. Video dersler güvenlik nedeniyle sadece platformumuzda izlenebilir.',
      popular: false
    },
    {
      id: 11,
      category: 'certificates',
      question: 'Sertifikam geçerli mi, nereler tarafından tanınır?',
      answer: 'Sertifikalarımız ulusal ve uluslararası pastacılık dernekleri tarafından tanınmaktadır. Ayrıca blockchain teknolojisi ile doğrulanabilir.',
      popular: false
    },
    {
      id: 12,
      category: 'payment',
      question: 'Kursu başkasına hediye edebilir miyim?',
      answer: 'Evet, ödeme sayfasında "Hediye Et" seçeneğini işaretleyerek kursu başkasına hediye edebilirsiniz. Alıcıya özel kod gönderilir.',
      popular: false
    }
  ]

  const filteredFAQs = activeCategory === 'all' 
    ? faqs 
    : faqs.filter(faq => faq.category === activeCategory)

  const popularFAQs = faqs.filter(faq => faq.popular)

  const toggleAccordion = (id) => {
    setOpenAccordion(openAccordion === id ? null : id)
  }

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
            <MessageCircleQuestion className="h-10 w-10 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
            Sık Sorulan Sorular
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Merak ettiğiniz soruların cevaplarını burada bulabilirsiniz
          </p>
          
          {/* Search Bar */}
          <div className="max-w-2xl mx-auto relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
            <Input 
              type="text"
              placeholder="Sorularınızı arayın..."
              className="pl-12 pr-4 py-4 text-lg"
            />
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-4 gap-8">
          
          {/* Sidebar - Categories */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Kategoriler</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {categories.map((category) => (
                      <li key={category.id}>
                        <button
                          onClick={() => setActiveCategory(category.id)}
                          className={`w-full text-left px-3 py-3 rounded-lg text-sm transition-all duration-200 ${
                            activeCategory === category.id
                              ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white'
                              : 'hover:bg-blue-50 text-gray-700'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-2">
                              <category.icon className="h-4 w-4" />
                              <span>{category.name}</span>
                            </div>
                            <Badge 
                              variant={activeCategory === category.id ? "secondary" : "outline"} 
                              className="text-xs"
                            >
                              {category.count}
                            </Badge>
                          </div>
                        </button>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              {/* Popular Questions */}
              <Card className="mt-6">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center">
                    <HelpCircle className="h-5 w-5 mr-2 text-blue-500" />
                    Popüler Sorular
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {popularFAQs.slice(0, 4).map((faq) => (
                      <li key={faq.id}>
                        <button
                          onClick={() => {
                            setActiveCategory(faq.category)
                            setOpenAccordion(faq.id)
                          }}
                          className="text-sm text-gray-700 hover:text-blue-600 transition-colors text-left leading-relaxed"
                        >
                          {faq.question}
                        </button>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* Main Content - FAQ List */}
          <div className="lg:col-span-3">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <div className="mb-6">
                <h2 className="text-2xl font-bold mb-2">
                  {activeCategory === 'all' ? 'Tüm Sorular' : categories.find(c => c.id === activeCategory)?.name}
                </h2>
                <p className="text-gray-600">
                  {filteredFAQs.length} soru bulundu
                </p>
              </div>

              <div className="space-y-4">
                {filteredFAQs.map((faq, index) => (
                  <motion.div
                    key={faq.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <Card className="overflow-hidden">
                      <button
                        onClick={() => toggleAccordion(faq.id)}
                        className="w-full text-left p-6 hover:bg-gray-50 transition-colors"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-start space-x-3">
                            {faq.popular && (
                              <Badge variant="secondary" className="mt-1">
                                Popüler
                              </Badge>
                            )}
                            <h3 className="font-semibold text-gray-900 leading-relaxed">
                              {faq.question}
                            </h3>
                          </div>
                          {openAccordion === faq.id ? (
                            <ChevronUp className="h-5 w-5 text-gray-400 flex-shrink-0" />
                          ) : (
                            <ChevronDown className="h-5 w-5 text-gray-400 flex-shrink-0" />
                          )}
                        </div>
                      </button>
                      
                      {openAccordion === faq.id && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          className="border-t border-gray-100"
                        >
                          <div className="p-6 pt-4">
                            <p className="text-gray-700 leading-relaxed">
                              {faq.answer}
                            </p>
                            <div className="mt-4 flex items-center space-x-4">
                              <span className="text-sm text-gray-500">Bu cevap yararlı oldu mu?</span>
                              <div className="flex space-x-2">
                                <Button variant="outline" size="sm">
                                  👍 Evet
                                </Button>
                                <Button variant="outline" size="sm">
                                  👎 Hayır
                                </Button>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </Card>
                  </motion.div>
                ))}
              </div>

              {/* Contact Section */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="mt-12"
              >
                <Card className="bg-gradient-to-r from-blue-50 to-purple-50">
                  <CardContent className="p-8 text-center">
                    <h3 className="text-2xl font-bold mb-4">Sorunuz cevaplanmadı mı?</h3>
                    <p className="text-gray-600 mb-6">
                      Aradığınız cevabı bulamadıysanız, destek ekibimiz size yardımcı olmaya hazır
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                      <Button asChild className="bg-gradient-to-r from-blue-500 to-purple-500">
                        <Link href="/help">Yardım Merkezi</Link>
                      </Button>
                      <Button variant="outline" asChild>
                        <Link href="/contact">İletişime Geç</Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}