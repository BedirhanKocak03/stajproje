'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ChefHat, Mail, Phone, MapPin, Facebook, Instagram, Twitter, Youtube, Heart } from 'lucide-react'
import { useState } from 'react'
import { toast } from 'sonner'

export function Footer() {
  const currentYear = new Date().getFullYear()
  const [newsletterEmail, setNewsletterEmail] = useState('')
  const [subscribing, setSubscribing] = useState(false)

  const handleNewsletterSubmit = async (e) => {
    e.preventDefault()
    if (!newsletterEmail.trim()) return
    
    setSubscribing(true)
    try {
      const response = await fetch('/api/newsletter', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email: newsletterEmail })
      })
      
      const data = await response.json()
      
      if (data.success) {
        toast.success(data.message)
        setNewsletterEmail('')
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      toast.error('Bir hata oluştu. Lütfen tekrar deneyin.')
    } finally {
      setSubscribing(false)
    }
  }

  const footerLinks = {
    courses: [
      { name: 'Temel Pasta Yapımı', href: '/courses/temel-pasta' },
      { name: 'İleri Seviye Pastacılık', href: '/courses/ileri-seviye' },
      { name: 'Cupcake Masterclass', href: '/courses/cupcake' },
      { name: 'Wedding Cake Design', href: '/courses/wedding-cake' },
    ],
    company: [
      { name: 'Hakkımızda', href: '/about' },
      { name: 'Eğitmenlerimiz', href: '/instructors' },
      { name: 'İletişim', href: '/contact' },
      { name: 'Blog', href: '/blog' },
    ],
    support: [
      { name: 'Yardım Merkezi', href: '/help' },
      { name: 'SSS', href: '/faq' },
      { name: 'Gizlilik Politikası', href: '/privacy' },
      { name: 'Kullanım Şartları', href: '/terms' },
    ]
  }

  const socialLinks = [
    { name: 'Facebook', icon: Facebook, href: '#', color: 'hover:text-blue-600' },
    { name: 'Instagram', icon: Instagram, href: '#', color: 'hover:text-pink-600' },
    { name: 'Twitter', icon: Twitter, href: '#', color: 'hover:text-sky-500' },
    { name: 'Youtube', icon: Youtube, href: '#', color: 'hover:text-red-600' },
  ]

  return (
    <footer className="relative bg-gradient-to-br from-pink-900 via-purple-900 to-amber-900 text-white">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-black/20" />
      <div className="absolute inset-0 opacity-10">
        <div className="w-full h-full" style={{
          backgroundImage: `url("data:image/svg+xml,${encodeURIComponent('<svg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"><g fill="none" fill-rule="evenodd"><g fill="#ffffff" fill-opacity="0.3"><circle cx="30" cy="30" r="2"/></g></g></svg>')}")`,
          backgroundRepeat: 'repeat'
        }} />
      </div>
      
      <div className="relative">
        {/* Wave Separator */}
        <div className="absolute top-0 left-0 w-full overflow-hidden">
          <svg className="relative block w-full h-16" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path
              d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z"
              fill="currentColor"
              className="text-pink-50/10"
            />
          </svg>
        </div>

        {/* Main Footer Content */}
        <div className="pt-20 pb-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
              
              {/* Brand Section */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="lg:col-span-1"
              >
                <div className="flex items-center space-x-3 mb-6">
                  <div className="bg-gradient-to-r from-pink-500 to-amber-500 p-3 rounded-xl">
                    <ChefHat className="h-8 w-8 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">Pastacılık Akademisi</h3>
                    <p className="text-pink-200 text-sm">Lezzet Sanatının Merkezi</p>
                  </div>
                </div>
                
                <p className="text-gray-300 text-sm leading-relaxed mb-6">
                  Profesyonel pastacılık eğitimleri ile hayallerinizdeki pastacı olun. 
                  Uzman eğitmenlerimiz eşliğinde pratik yaparak öğrenin.
                </p>

                {/* Contact Info */}
                <div className="space-y-3">
                  <div className="flex items-center space-x-3 text-sm">
                    <Mail className="h-4 w-4 text-pink-400" />
                    <span className="text-gray-300">info@pastaciliakademisi.com</span>
                  </div>
                  <div className="flex items-center space-x-3 text-sm">
                    <Phone className="h-4 w-4 text-pink-400" />
                    <span className="text-gray-300">+90 212 555 0123</span>
                  </div>
                  <div className="flex items-center space-x-3 text-sm">
                    <MapPin className="h-4 w-4 text-pink-400" />
                    <span className="text-gray-300">İstanbul, Türkiye</span>
                  </div>
                </div>
              </motion.div>

              {/* Courses Links */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
              >
                <h4 className="text-lg font-semibold mb-6 text-pink-100">Kurslarımız</h4>
                <ul className="space-y-3">
                  {footerLinks.courses.map((link, index) => (
                    <li key={index}>
                      <Link 
                        href={link.href}
                        className="text-gray-300 hover:text-pink-300 transition-colors duration-200 text-sm hover:translate-x-1 transform inline-block"
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* Company Links */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <h4 className="text-lg font-semibold mb-6 text-pink-100">Kurumsal</h4>
                <ul className="space-y-3">
                  {footerLinks.company.map((link, index) => (
                    <li key={index}>
                      <Link 
                        href={link.href}
                        className="text-gray-300 hover:text-pink-300 transition-colors duration-200 text-sm hover:translate-x-1 transform inline-block"
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* Support & Newsletter */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                <h4 className="text-lg font-semibold mb-6 text-pink-100">Destek</h4>
                <ul className="space-y-3 mb-8">
                  {footerLinks.support.map((link, index) => (
                    <li key={index}>
                      <Link 
                        href={link.href}
                        className="text-gray-300 hover:text-pink-300 transition-colors duration-200 text-sm hover:translate-x-1 transform inline-block"
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>

                {/* Newsletter */}
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                  <h5 className="font-semibold mb-2 text-pink-100">Bülten</h5>
                  <p className="text-xs text-gray-300 mb-3">
                    Yeni kurslar ve özel fırsatlardan haberdar olun.
                  </p>
                  <form onSubmit={handleNewsletterSubmit} className="flex">
                    <input
                      type="email"
                      value={newsletterEmail}
                      onChange={(e) => setNewsletterEmail(e.target.value)}
                      placeholder="E-posta adresiniz"
                      className="flex-1 px-3 py-2 bg-white/20 border border-white/30 rounded-l-lg text-white placeholder-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-pink-500"
                      required
                    />
                    <button 
                      type="submit"
                      disabled={subscribing}
                      className="px-4 py-2 bg-gradient-to-r from-pink-500 to-amber-500 rounded-r-lg hover:from-pink-600 hover:to-amber-600 transition-all duration-200 text-sm font-medium disabled:opacity-50"
                    >
                      {subscribing ? 'Gönderiliyor...' : 'Abone Ol'}
                    </button>
                  </form>
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/20 bg-black/30 backdrop-blur-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              
              {/* Copyright */}
              <motion.div 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="flex items-center space-x-2 text-sm text-gray-300"
              >
                <span>© {currentYear} Pastacılık Akademisi. Tüm hakları saklıdır.</span>
                <Heart className="h-4 w-4 text-pink-400 fill-current" />
                <span>ile yapıldı</span>
              </motion.div>

              {/* Social Links */}
              <motion.div 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="flex items-center space-x-4"
              >
                {socialLinks.map((social, index) => {
                  const Icon = social.icon
                  return (
                    <Link
                      key={index}
                      href={social.href}
                      className={`text-gray-400 ${social.color} transition-colors duration-200 transform hover:scale-110`}
                      aria-label={social.name}
                    >
                      <Icon className="h-5 w-5" />
                    </Link>
                  )
                })}
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}