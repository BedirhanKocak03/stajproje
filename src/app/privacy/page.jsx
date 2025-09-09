'use client'

import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Shield, 
  Eye, 
  Lock, 
  Database, 
  Cookie, 
  Mail,
  FileText,
  Clock,
  AlertTriangle
} from 'lucide-react'

export default function PrivacyPage() {
  const lastUpdated = '15 Aralık 2024'
  
  const sections = [
    {
      id: 'introduction',
      title: 'Giriş',
      icon: FileText,
      content: `
        Pastacılık Akademisi olarak, kişisel verilerinizin korunması konusunda titizlikle hareket etmekteyiz. 
        Bu Gizlilik Politikası, kişisel verilerinizin nasıl toplandığı, kullanıldığı, saklandığı ve korunduğu 
        hakkında bilgi vermektedir. Hizmetlerimizi kullanarak bu politikayı kabul etmiş sayılırsınız.
      `
    },
    {
      id: 'data-collection',
      title: 'Toplanan Veriler',
      icon: Database,
      content: `
        Aşağıdaki kişisel veriler toplanabilir:
        • Kimlik bilgileri (ad, soyad, doğum tarihi)
        • İletişim bilgileri (e-posta, telefon, adres)
        • Eğitim ve meslek bilgileri
        • Ödeme bilgileri (güvenli ödeme sağlayıcıları aracılığıyla)
        • Platform kullanım verileri ve tercihler
        • Çerezler ve benzeri teknolojiler yoluyla toplanan veriler
      `
    },
    {
      id: 'data-usage',
      title: 'Verilerin Kullanımı',
      icon: Eye,
      content: `
        Kişisel verileriniz aşağıdaki amaçlarla kullanılır:
        • Eğitim hizmetlerinin sağlanması ve kurs kayıtlarının yönetimi
        • Ödeme işlemlerinin gerçekleştirilmesi
        • Müşteri destek hizmetlerinin sunulması
        • Platform güvenliğinin sağlanması
        • Yasal yükümlülüklerin yerine getirilmesi
        • Pazarlama ve tanıtım faaliyetleri (izniniz dahilinde)
        • Hizmet kalitesinin artırılması için analiz çalışmaları
      `
    },
    {
      id: 'data-sharing',
      title: 'Veri Paylaşımı',
      icon: Shield,
      content: `
        Kişisel verileriniz aşağıdaki durumlar haricinde üçüncü taraflarla paylaşılmaz:
        • Yasal zorunluluklar gereği mahkeme kararları
        • Ödeme işlemleri için güvenli ödeme sağlayıcıları
        • E-posta gönderim hizmetleri için entegre platformlar
        • Bulut depolama hizmet sağlayıcıları (şifrelenmiş olarak)
        • Analitik hizmetler (anonim hale getirilerek)
        
        Tüm üçüncü taraf entegrasyonları GDPR ve KVKK uyumlu olarak gerçekleştirilir.
      `
    },
    {
      id: 'cookies',
      title: 'Çerezler ve Takip',
      icon: Cookie,
      content: `
        Web sitemizde aşağıdaki çerez türlerini kullanmaktayız:
        
        Zorunlu Çerezler:
        • Oturum yönetimi ve güvenlik
        • Tercih ayarlarının hatırlanması
        
        Analitik Çerezler:
        • Site kullanım istatistikleri
        • Performans optimizasyonu
        
        Pazarlama Çerezleri:
        • Kişiselleştirilmiş reklam deneyimi
        • Sosyal medya entegrasyonları
        
        Çerez ayarlarınızı istediğiniz zaman değiştirebilirsiniz.
      `
    },
    {
      id: 'security',
      title: 'Veri Güvenliği',
      icon: Lock,
      content: `
        Verilerinizin korunması için aldığımız güvenlik önlemleri:
        • SSL şifreleme ile güvenli veri aktarımı
        • Güvenli sunucu altyapısı ve düzenli güncellemeler
        • Erişim kontrolü ve yetkilendirme sistemleri
        • Düzenli güvenlik denetimleri ve penetrasyon testleri
        • Veri yedekleme ve kurtarma planları
        • Personel eğitimleri ve gizlilik anlaşmaları
        
        Buna rağmen internet üzerinden yapılan hiçbir veri aktarımının %100 güvenli olmadığını unutmayın.
      `
    },
    {
      id: 'retention',
      title: 'Veri Saklama',
      icon: Clock,
      content: `
        Kişisel verileriniz aşağıdaki süreler boyunca saklanır:
        • Hesap bilgileri: Hesap aktif olduğu sürece
        • Kurs kayıtları: Kurs tamamlandıktan sonra 5 yıl
        • Ödeme kayıtları: Vergi mevzuatı gereği 10 yıl
        • İletişim kayıtları: Son iletişimden itibaren 3 yıl
        • Pazarlama izinleri: İzin geri çekilene kadar
        
        Yasal saklama süreleri dolduğunda verileriniz güvenli bir şekilde silinir.
      `
    },
    {
      id: 'rights',
      title: 'Haklarınız',
      icon: AlertTriangle,
      content: `
        KVKK ve GDPR kapsamında aşağıdaki haklara sahipsiniz:
        • Kişisel verilerinizin işlenip işlenmediğini öğrenme
        • İşlenen verileriniz hakkında bilgi talep etme
        • İşleme amacını ve amacına uygun kullanılıp kullanılmadığını öğrenme
        • Yurt içinde/dışında aktarıldığı üçüncü kişileri bilme
        • Eksik/yanlış işlenmiş verilerin düzeltilmesini isteme
        • Verilerin silinmesini veya yok edilmesini isteme
        • Düzeltme, silme, yok etme işlemlerinin paylaştığımız üçüncü kişilere bildirilmesini isteme
        • İşlenen verilerin analiz edilmesi suretiyle aleyhinize sonuç çıkarılmasına itiraz etme
        • Kanuna aykırı veri işleme nedeniyle zarara uğramanız halinde zararın giderilmesini talep etme
      `
    }
  ]

  const contactInfo = {
    email: 'gizlilik@pastaciliakademisi.com',
    address: 'Pastacılık Akademisi A.Ş.\nLevent Mahallesi, Teknoloji Sokak No:123\n34330 Beşiktaş/İstanbul',
    phone: '+90 212 555 0123'
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 pt-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <div className="bg-gradient-to-r from-slate-600 to-blue-600 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
            <Shield className="h-10 w-10 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-slate-700 to-blue-700 bg-clip-text text-transparent mb-4">
            Gizlilik Politikası
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-6">
            Kişisel verilerinizin korunması bizim için önceliktir
          </p>
          <Badge variant="outline" className="text-sm">
            <Clock className="h-3 w-3 mr-1" />
            Son güncelleme: {lastUpdated}
          </Badge>
        </motion.div>

        {/* Table of Contents */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-12"
        >
          <Card>
            <CardHeader>
              <CardTitle>İçindekiler</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-2">
                {sections.map((section, index) => (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    className="flex items-center space-x-2 p-2 rounded-lg hover:bg-gray-50 transition-colors text-sm"
                  >
                    <section.icon className="h-4 w-4 text-blue-600" />
                    <span>{index + 1}. {section.title}</span>
                  </a>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Policy Sections */}
        <div className="space-y-8">
          {sections.map((section, index) => (
            <motion.div
              key={section.id}
              id={section.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 + 0.2 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-3">
                    <div className="bg-gradient-to-r from-slate-500 to-blue-500 w-10 h-10 rounded-lg flex items-center justify-center">
                      <section.icon className="h-5 w-5 text-white" />
                    </div>
                    <span>{index + 1}. {section.title}</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="prose prose-gray max-w-none">
                    <div className="whitespace-pre-line text-gray-700 leading-relaxed">
                      {section.content}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Contact Information */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-12"
        >
          <Card className="bg-gradient-to-r from-slate-50 to-blue-50">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Mail className="h-6 w-6 text-blue-600" />
                <span>İletişim</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold mb-3">Veri Sorumlusu</h4>
                  <div className="space-y-2 text-sm text-gray-700">
                    <p className="whitespace-pre-line">{contactInfo.address}</p>
                    <p><strong>Telefon:</strong> {contactInfo.phone}</p>
                    <p><strong>E-posta:</strong> {contactInfo.email}</p>
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold mb-3">Veri Talebi</h4>
                  <p className="text-sm text-gray-700 mb-4">
                    Kişisel verilerinizle ilgili talep ve şikayetleriniz için bizimle iletişime geçin.
                  </p>
                  <Button className="bg-gradient-to-r from-slate-600 to-blue-600">
                    <Mail className="h-4 w-4 mr-2" />
                    İletişime Geç
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Legal Notice */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className="mt-8 p-6 bg-yellow-50 border border-yellow-200 rounded-lg"
        >
          <div className="flex items-start space-x-3">
            <AlertTriangle className="h-5 w-5 text-yellow-600 mt-0.5" />
            <div className="text-sm text-yellow-800">
              <p className="font-semibold mb-1">Önemli Not:</p>
              <p>
                Bu Gizlilik Politikası zaman zaman güncellenebilir. 
                Önemli değişiklikler durumunda size e-posta ile bildirim göndereceğiz. 
                Güncel versiyonu düzenli olarak kontrol etmenizi öneririz.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}