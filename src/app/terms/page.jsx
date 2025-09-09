'use client'

import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  FileText, 
  Scale, 
  UserCheck, 
  CreditCard, 
  Laptop, 
  AlertTriangle,
  Shield,
  Clock,
  CheckCircle,
  XCircle
} from 'lucide-react'

export default function TermsPage() {
  const lastUpdated = '15 Aralık 2024'
  const effectiveDate = '1 Ocak 2024'
  
  const sections = [
    {
      id: 'definitions',
      title: 'Tanımlar',
      icon: FileText,
      content: `
        Bu sözleşmede kullanılan terimler:
        • "Platform": Pastacılık Akademisi web sitesi ve mobil uygulaması
        • "Hizmet": Platform üzerinden sunulan tüm eğitim hizmetleri
        • "Kullanıcı": Platform'a kayıt olan ve hizmetlerden yararlanan kişiler
        • "İçerik": Platform'da yer alan video, metin, görsel, ses ve diğer materyaller
        • "Kurs": Platform üzerinden sunulan eğitim programları
        • "Sertifika": Kurs tamamlama belgeleri
      `
    },
    {
      id: 'acceptance',
      title: 'Kabul ve Uygulanabilirlik',
      icon: UserCheck,
      content: `
        • Bu sözleşme Platform'u kullanmaya başladığınız anda yürürlüğe girer
        • 18 yaşından küçük kullanıcılar için veli onayı zorunludur
        • Sözleşme şartlarını kabul etmiyorsanız Platform'u kullanamassınız
        • Güncellemelerde önemli değişiklikler olduğunda e-posta ile bilgilendirileceksiniz
        • Türkiye Cumhuriyeti yasalarına tabidir
        • Tüm uyuşmazlıklar İstanbul mahkemelerinde çözülür
      `
    },
    {
      id: 'registration',
      title: 'Hesap Oluşturma ve Güvenlik',
      icon: Shield,
      content: `
        Hesap Açma Koşulları:
        • Doğru ve güncel bilgiler sağlamalısınız
        • Her kullanıcı yalnızca bir hesap açabilir
        • Hesap bilgilerinizi güncel tutmakla yükümlüsünüz
        
        Güvenlik Sorumlulukları:
        • Şifrenizi gizli tutmakla yükümlüsünüz
        • Hesabınızdaki tüm aktivitelerden sorumlusunuz
        • Güvenlik ihlali durumunda derhal bize bildirmelisiniz
        • Sahte hesap açmak yasaktır
        • Hesap paylaşımı yapılamaz
      `
    },
    {
      id: 'services',
      title: 'Hizmet Kullanımı',
      icon: Laptop,
      content: `
        İzin Verilen Kullanımlar:
        • Kişisel eğitim amaçlı içerik izleme
        • Kurs materyallerini indirme (belirtilen kısımlar)
        • Sertifika programlarına katılım
        • Topluluk forumlarına katılım
        
        Yasak Faaliyetler:
        • İçerikleri üçüncü taraflarla paylaşma
        • Ticari amaçlı kullanım
        • Teknik sistemleri bozmaya yönelik girişimler
        • Sahte kimlik kullanımı
        • Telif hakkı ihlali
        • Spam veya zararlı içerik gönderimi
        • Platform'un normal işleyişini bozmak
      `
    },
    {
      id: 'payment',
      title: 'Ödeme ve Faturalandırma',
      icon: CreditCard,
      content: `
        Ödeme Koşulları:
        • Tüm ücretler Türk Lirası üzerinden tahsil edilir
        • Ödeme kurs erişimi öncesinde yapılmalıdır
        • KDV dahil fiyatlar görüntülenir
        • Taksitli ödeme seçenekleri mevcuttur
        
        İade Politikası:
        • İlk 7 gün içinde koşulsuz iade
        • Kursun %25'ini geçmediğiniz durumda iade mümkün
        • İade talepleri yazılı olarak bildirilmeli
        • İade işlemi 10 iş günü içinde tamamlanır
        • Hediye edilen kurslar iade edilemez
        
        Fiyat Değişiklikleri:
        • Kayıt olduğunuz kurs ücretleri değişmez
        • Yeni kurslar için fiyat değişikliği olabilir
        • Kampanya fiyatları sınırlı süreli olabilir
      `
    },
    {
      id: 'intellectual',
      title: 'Fikri Mülkiyet Hakları',
      icon: Scale,
      content: `
        Platform İçeriği:
        • Tüm içerikler Pastacılık Akademisi'ne aittir
        • Kullanıcılara sadece kullanım lisansı verilir
        • İçeriklerin kopyalanması, dağıtılması yasaktır
        • Ters mühendislik yapılamaz
        
        Kullanıcı İçeriği:
        • Yüklediğiniz içerikler size aittir
        • Platform'a sınırlı kullanım lisansı verirsiniz
        • Yasa dışı içerik yükleme yasağı
        • Platform yönetimi uygunsuz içeriği kaldırabilir
        
        Marka ve Logolar:
        • Platform markaları tescilli markadır
        • İzinsiz kullanım yasaktır
        • Ticari amaçlı kullanılamaz
      `
    },
    {
      id: 'limitation',
      title: 'Sorumluluk Sınırlaması',
      icon: AlertTriangle,
      content: `
        Platform Sorumluluğu:
        • Teknik arızalar için mümkün olan en kısa sürede müdahale edilir
        • %100 kesintisiz hizmet garantisi verilmez
        • Kullanıcı hatalarından sorumluluk alınmaz
        • Üçüncü taraf hizmetlerindeki sorunlar kapsam dışıdır
        
        Kullanıcı Sorumluluğu:
        • Platform kurallarına uymakla yükümlüsünüz
        • Diğer kullanıcılara saygılı davranmalısınız
        • Yasa dışı faaliyetlerde bulunamazsınız
        • Telif hakkı ihlali yapamazsınız
        
        Zararlar:
        • Dolaylı zararlardan sorumluluk alınmaz
        • Sorumluluk ödenen ücretle sınırlıdır
        • Kar kaybı, veri kaybı dahil değildir
      `
    },
    {
      id: 'termination',
      title: 'Hesap Kapatma',
      icon: XCircle,
      content: `
        Kullanıcı Tarafından:
        • Hesabınızı istediğiniz zaman kapatabilirsiniz
        • Devam eden kurslarınız tamamlanana kadar erişim devam eder
        • Sertifikalarınız platforma kayıtlı kalır
        
        Platform Tarafından:
        • Sözleşme ihlali durumunda hesap kapatılabilir
        • Yasa dışı faaliyetlerde bulunan hesaplar kapatılır
        • Uyarı sonrası düzeltme fırsatı verilir
        • Ciddi ihlallerde anında kapatma yapılabilir
        
        Hesap Kapatma Sonuçları:
        • Tüm erişim hakları sona erer
        • Kişisel veriler gizlilik politikası gereği işlenir
        • Ödeme iadesi koşullara göre değerlendirilir
      `
    },
    {
      id: 'changes',
      title: 'Sözleşme Değişiklikleri',
      icon: Clock,
      content: `
        • Bu sözleşme zaman zaman güncellenebilir
        • Önemli değişiklikler e-posta ile duyurulur
        • Güncellemeler 30 gün sonra yürürlüğe girer
        • Değişiklikleri kabul etmiyorsanız hesabınızı kapatabilirsiniz
        • Platform'u kullanmaya devam etmek değişiklikleri kabul anlamına gelir
        • Yasal zorunluluk halinde anında güncelleme yapılabilir
      `
    }
  ]

  const keyPoints = [
    {
      title: '7 Gün İade Garantisi',
      description: 'Koşulsuz iade hakkı',
      icon: CheckCircle,
      color: 'text-green-600'
    },
    {
      title: 'Yaşam Boyu Erişim',
      description: 'Satın aldığınız kurslara sınırsız erişim',
      icon: CheckCircle,
      color: 'text-blue-600'
    },
    {
      title: 'Sertifika Garantisi',
      description: 'Başarıyla tamamlanan kurslar için',
      icon: CheckCircle,
      color: 'text-purple-600'
    },
    {
      title: 'Mobil Erişim',
      description: 'Her yerden ders takibi',
      icon: CheckCircle,
      color: 'text-orange-600'
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50 pt-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <div className="bg-gradient-to-r from-slate-600 to-indigo-600 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
            <Scale className="h-10 w-10 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-slate-700 to-indigo-700 bg-clip-text text-transparent mb-4">
            Kullanım Şartları
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-6">
            Platform kullanımına ilişkin hak ve yükümlülükler
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Badge variant="outline" className="text-sm">
              <Clock className="h-3 w-3 mr-1" />
              Son güncelleme: {lastUpdated}
            </Badge>
            <Badge variant="outline" className="text-sm">
              <CheckCircle className="h-3 w-3 mr-1" />
              Yürürlük: {effectiveDate}
            </Badge>
          </div>
        </motion.div>

        {/* Key Benefits */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-12"
        >
          {keyPoints.map((point, index) => (
            <Card key={index} className="text-center">
              <CardContent className="p-4">
                <point.icon className={`h-8 w-8 mx-auto mb-2 ${point.color}`} />
                <h4 className="font-semibold text-sm mb-1">{point.title}</h4>
                <p className="text-xs text-gray-600">{point.description}</p>
              </CardContent>
            </Card>
          ))}
        </motion.div>

        {/* Table of Contents */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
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
                    <section.icon className="h-4 w-4 text-indigo-600" />
                    <span>{index + 1}. {section.title}</span>
                  </a>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Terms Sections */}
        <div className="space-y-8">
          {sections.map((section, index) => (
            <motion.div
              key={section.id}
              id={section.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 + 0.3 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-3">
                    <div className="bg-gradient-to-r from-slate-500 to-indigo-500 w-10 h-10 rounded-lg flex items-center justify-center">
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

        {/* Contact and Legal */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0 }}
          className="mt-12 grid md:grid-cols-2 gap-6"
        >
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Yasal Bilgiler</CardTitle>
            </CardHeader>
            <CardContent className="text-sm space-y-2">
              <p><strong>Şirket:</strong> Pastacılık Akademisi A.Ş.</p>
              <p><strong>Adres:</strong> Levent Mah. Teknoloji Sok. No:123<br />34330 Beşiktaş/İstanbul</p>
              <p><strong>Vergi No:</strong> 1234567890</p>
              <p><strong>Ticaret Sicil:</strong> İstanbul 123456</p>
              <p><strong>E-posta:</strong> hukuk@pastaciliakademisi.com</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Hukuki Uyuşmazlıklar</CardTitle>
            </CardHeader>
            <CardContent className="text-sm space-y-2">
              <p>Bu sözleşmeden doğacak uyuşmazlıklar:</p>
              <ul className="list-disc list-inside space-y-1 text-gray-600">
                <li>Öncelikle dostane çözüm aranır</li>
                <li>Türkiye Cumhuriyeti yasalarına tabidir</li>
                <li>İstanbul mahkemeleri yetkilidir</li>
                <li>Tüketici hakem heyetlerine başvuru hakkı saklıdır</li>
              </ul>
            </CardContent>
          </Card>
        </motion.div>

        {/* Final Notice */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1 }}
          className="mt-8 p-6 bg-indigo-50 border border-indigo-200 rounded-lg"
        >
          <div className="flex items-start space-x-3">
            <AlertTriangle className="h-5 w-5 text-indigo-600 mt-0.5" />
            <div className="text-sm text-indigo-800">
              <p className="font-semibold mb-1">Önemli Hatırlatma:</p>
              <p>
                Bu Kullanım Şartları'nı düzenli olarak gözden geçirmenizi öneririz. 
                Platform'u kullanmaya devam etmek bu şartları kabul ettiğiniz anlamına gelir. 
                Sorularınız için hukuk@pastaciliakademisi.com adresinden bizimle iletişime geçebilirsiniz.
              </p>
            </div>
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
          className="mt-8 text-center"
        >
          <p className="text-gray-600 mb-4">Şartları okudunuz ve kabul ediyorsanız eğitime başlayabilirsiniz</p>
          <Button size="lg" className="bg-gradient-to-r from-slate-600 to-indigo-600">
            Kurslara Göz At
          </Button>
        </motion.div>
      </div>
    </div>
  )
}