'use client'

import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Calendar, Clock, User, Search, BookOpen, TrendingUp, Heart, Play, X } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import React from 'react'
import { toast } from 'sonner'

export default function BlogPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState('all')
  const [newsletterEmail, setNewsletterEmail] = useState('')
  const [isSubscribing, setIsSubscribing] = useState(false)
  const [currentPage, setCurrentPage] = useState(1)
  const [filteredPosts, setFilteredPosts] = useState([])
  const [showVideoModal, setShowVideoModal] = useState(false)

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      const filtered = blogPosts.filter(post => 
        post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(searchQuery.toLowerCase())
      )
      setFilteredPosts(filtered)
      toast.success(`${filtered.length} sonuç bulundu`)
    } else {
      setFilteredPosts(blogPosts)
    }
  }

  const handleCategoryChange = (categoryName) => {
    setActiveCategory(categoryName)
    if (categoryName === 'Tüm Yazılar') {
      setFilteredPosts(blogPosts)
    } else {
      const filtered = blogPosts.filter(post => post.category === categoryName)
      setFilteredPosts(filtered)
    }
    toast.info(`${categoryName} kategorisi seçildi`)
  }

  const handleNewsletterSubmit = async (e) => {
    e.preventDefault()
    if (!newsletterEmail.trim()) {
      toast.error('Lütfen e-posta adresinizi girin')
      return
    }

    setIsSubscribing(true)
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000))
      toast.success('Başarıyla abone oldunuz! Yeni yazılarımızı e-posta ile alacaksınız.')
      setNewsletterEmail('')
    } catch (error) {
      toast.error('Abone olurken bir hata oluştu')
    } finally {
      setIsSubscribing(false)
    }
  }

  const handlePostClick = (post) => {
    toast.info(`"${post.title}" makalesini açıyor...`)
  }

  const handleLoadMore = () => {
    setCurrentPage(prev => prev + 1)
    toast.info('Daha fazla yazı yüklenyor...')
  }

  const handleVideoPlay = () => {
    setShowVideoModal(true)
    toast.success('Tanıtım videosu oynatılıyor...')
  }

  const closeVideoModal = () => {
    setShowVideoModal(false)
  }
  const featuredPost = {
    id: 1,
    title: 'Pastacılıkta 2024 Trendleri: Sürdürülebilir ve Sağlıklı Alternatifler',
    excerpt: 'Bu yıl pastacılık dünyasında öne çıkan trendler neler? Vegan seçeneklerden glutensiz tariflere kadar her şey burada.',
    image: 'https://images.unsplash.com/photo-1571115764595-644a1f56a55c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    author: 'Chef Maria Rossi',
    date: '15 Aralık 2024',
    readTime: '8 dk',
    category: 'Trendler',
    featured: true
  }

  const blogPosts = [
    {
      id: 2,
      title: 'Mükemmel Buttercream İçin 10 Altın Kural',
      excerpt: 'Kremsi, pürüzsüz ve lezzetli buttercream yapmanın sırları. Uzmanlardan pratik ipuçları.',
      image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
      author: 'Chef Victoria Swan',
      date: '12 Aralık 2024',
      readTime: '5 dk',
      category: 'Teknikler'
    },
    {
      id: 3,
      title: 'Evde Pasta İşi Kurmanın Detaylı Rehberi',
      excerpt: 'Hobiden profesyonel işletmeye: Evden pasta işi kurma sürecinin A\'dan Z\'ye anlatımı.',
      image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
      author: 'Chef Alex Chen',
      date: '10 Aralık 2024',
      readTime: '12 dk',
      category: 'İş Fikirleri'
    },
    {
      id: 4,
      title: 'Çikolata Tempering: Parlak ve Çıtır Çikolata Sırları',
      excerpt: 'Profesyonel çikolatacılar gibi mükemmel tempering yapın. Adım adım görsel rehber.',
      image: 'https://images.unsplash.com/photo-1511381939415-e44015466834?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
      author: 'Chef Sophie Dubois',
      date: '8 Aralık 2024',
      readTime: '7 dk',
      category: 'Teknikler'
    },
    {
      id: 5,
      title: 'Düğün Pastası Fiyatlandırması: Nasıl Karlı Olursunuz?',
      excerpt: 'Düğün pastası işinde doğru fiyatlandırma stratejileri ve maliyet hesaplama yöntemleri.',
      image: 'https://images.unsplash.com/photo-1464207687429-7505649dae38?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
      author: 'Chef Victoria Swan',
      date: '5 Aralık 2024',
      readTime: '9 dk',
      category: 'İş Fikirleri'
    },
    {
      id: 6,
      title: 'Seasonal Ingredients: Mevsimsel Malzemelerle Yaratıcı Tarifler',
      excerpt: 'Her mevsimin kendine özgü tatlarını pastalarınıza nasıl yansıtabilirsiniz?',
      image: 'https://images.unsplash.com/photo-1486427944299-d1955d23e34d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
      author: 'Chef Maria Rossi',
      date: '3 Aralık 2024',
      readTime: '6 dk',
      category: 'Tarifler'
    }
  ]

  const categories = [
    { name: 'Tüm Yazılar', count: 24, active: true },
    { name: 'Teknikler', count: 8 },
    { name: 'Tarifler', count: 6 },
    { name: 'İş Fikirleri', count: 5 },
    { name: 'Trendler', count: 3 },
    { name: 'Ekipman', count: 2 }
  ]

  const popularPosts = [
    'Fondant vs Buttercream: Hangisini Seçmeli?',
    'Pasta Fotoğrafçılığı İpuçları',
    'Allerjen-Free Pasta Tarifleri',
    'Pastacı Olmak İçin Gerekli Beceriler'
  ]

  // Initialize filtered posts on component mount
  React.useEffect(() => {
    setFilteredPosts(blogPosts)
  }, [])

  // Handle escape key for modal
  React.useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape' && showVideoModal) {
        closeVideoModal()
      }
    }
    
    document.addEventListener('keydown', handleEscape)
    return () => document.removeEventListener('keydown', handleEscape)
  }, [showVideoModal])

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-amber-50 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <div className="bg-gradient-to-r from-pink-500 to-amber-500 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
            <BookOpen className="h-10 w-10 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-pink-600 to-amber-600 bg-clip-text text-transparent mb-4">
            Pastacılık Blog
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Pastacılık dünyasından en güncel haberler, teknikler ve ilham verici tarifler
          </p>
          
          {/* Video Button */}
          <div className="mb-8">
            <Button 
              onClick={handleVideoPlay}
              size="lg" 
              className="bg-gradient-to-r from-pink-500 to-amber-500 hover:from-pink-600 hover:to-amber-600 text-white font-semibold px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 animate-pulse"
            >
              <Play className="h-5 w-5 mr-2 fill-white" />
              🎬 Tanıtım Videosu İzle
            </Button>
            <p className="text-sm text-gray-500 mt-2">
              Pastacılık dünyasına yolculuğunuzu keşfedin!
            </p>
          </div>
          
          {/* Search Bar */}
          <form onSubmit={handleSearch} className="max-w-md mx-auto relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
            <Input 
              type="text"
              placeholder="Blog yazılarında ara..."
              className="pl-10 pr-4 py-3 text-center"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </form>
        </motion.div>

        <div className="grid lg:grid-cols-4 gap-8">
          
          {/* Main Content */}
          <div className="lg:col-span-3 space-y-8">
            
            {/* Featured Post */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <Card className="overflow-hidden cursor-pointer hover:shadow-xl transition-shadow" onClick={() => handlePostClick(featuredPost)}>
                <div className="relative h-64 md:h-80">
                  <Image
                    src={featuredPost.image}
                    alt={featuredPost.title}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-gradient-to-r from-pink-500 to-amber-500 text-white">
                      Öne Çıkan
                    </Badge>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6 text-white">
                    <Badge variant="secondary" className="mb-3">
                      {featuredPost.category}
                    </Badge>
                    <h2 className="text-2xl md:text-3xl font-bold mb-3">
                      {featuredPost.title}
                    </h2>
                    <p className="text-gray-200 mb-4">
                      {featuredPost.excerpt}
                    </p>
                    <div className="flex items-center space-x-4 text-sm">
                      <div className="flex items-center space-x-1">
                        <User className="h-4 w-4" />
                        <span>{featuredPost.author}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Calendar className="h-4 w-4" />
                        <span>{featuredPost.date}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock className="h-4 w-4" />
                        <span>{featuredPost.readTime}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>

            {/* Blog Posts Grid */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="grid md:grid-cols-2 gap-6"
            >
              {(filteredPosts.length > 0 ? filteredPosts : blogPosts).map((post, index) => (
                <Card key={post.id} className="overflow-hidden hover:shadow-lg transition-all duration-300 cursor-pointer" onClick={() => handlePostClick(post)}>
                  <div className="relative h-48">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute top-3 left-3">
                      <Badge variant="secondary" className="text-xs">
                        {post.category}
                      </Badge>
                    </div>
                  </div>
                  <CardContent className="p-4">
                    <h3 className="font-bold text-lg mb-2 line-clamp-2 hover:text-pink-600 transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center justify-between text-xs text-gray-500">
                      <div className="flex items-center space-x-2">
                        <User className="h-3 w-3" />
                        <span>{post.author}</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <div className="flex items-center space-x-1">
                          <Calendar className="h-3 w-3" />
                          <span>{post.date}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Clock className="h-3 w-3" />
                          <span>{post.readTime}</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </motion.div>

            {/* Load More */}
            <div className="text-center">
              <Button variant="outline" size="lg" onClick={handleLoadMore}>
                Daha Fazla Yazı Yükle
              </Button>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            
            {/* Categories */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Kategoriler</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {categories.map((category, index) => (
                      <li key={index}>
                        <button 
                          onClick={() => handleCategoryChange(category.name)}
                          className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                            activeCategory === category.name || (activeCategory === 'all' && category.name === 'Tüm Yazılar')
                              ? 'bg-gradient-to-r from-pink-500 to-amber-500 text-white' 
                              : 'hover:bg-pink-50 text-gray-700'
                          }`}
                        >
                          <div className="flex justify-between items-center">
                            <span>{category.name}</span>
                            <span className={`text-xs ${
                              activeCategory === category.name || (activeCategory === 'all' && category.name === 'Tüm Yazılar') 
                                ? 'text-pink-100' 
                                : 'text-gray-500'
                            }`}>
                              {category.count}
                            </span>
                          </div>
                        </button>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>

            {/* Popular Posts */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center">
                    <TrendingUp className="h-5 w-5 mr-2 text-pink-500" />
                    Popüler Yazılar
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {popularPosts.map((post, index) => (
                      <li key={index}>
                        <button 
                          onClick={() => toast.info(`"${post}" makalesini açıyor...`)}
                          className="text-sm text-gray-700 hover:text-pink-600 transition-colors leading-relaxed line-clamp-2 text-left"
                        >
                          {post}
                        </button>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>

            {/* Newsletter Signup */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
            >
              <Card className="bg-gradient-to-br from-pink-50 to-amber-50">
                <CardContent className="p-6 text-center">
                  <Heart className="h-12 w-12 mx-auto mb-4 text-pink-500" />
                  <h4 className="font-semibold mb-2">Blog Güncellemeleri</h4>
                  <p className="text-sm text-gray-600 mb-4">
                    Yeni yazılarımızdan haberdar olmak için abone olun
                  </p>
                  <div className="space-y-3">
                    <Input 
                      type="email" 
                      placeholder="E-posta adresiniz" 
                      value={newsletterEmail}
                      onChange={(e) => setNewsletterEmail(e.target.value)}
                    />
                    <Button 
                      onClick={handleNewsletterSubmit}
                      className="w-full bg-gradient-to-r from-pink-500 to-amber-500"
                      disabled={isSubscribing}
                    >
                      {isSubscribing ? 'Abone Oluyor...' : 'Abone Ol'}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
        
        {/* Video Modal */}
        {showVideoModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-[9999] p-4"
            onClick={closeVideoModal}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="relative bg-white rounded-lg overflow-hidden max-w-4xl w-full max-h-[80vh]"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={closeVideoModal}
                className="absolute top-4 right-4 z-10 bg-black bg-opacity-50 hover:bg-opacity-75 text-white rounded-full p-2 transition-all"
              >
                <X className="h-6 w-6" />
              </button>
              
              {/* Video Content */}
              <div className="aspect-video bg-gray-900 flex items-center justify-center relative">
                <video 
                  controls 
                  autoPlay 
                  className="w-full h-full"
                  poster="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                >
                  {/* Sample pastry video */}
                  <source src="https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4" type="video/mp4" />
                  <source src="https://www.learningcontainer.com/wp-content/uploads/2020/05/sample-mp4-file.mp4" type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
                
                {/* Play button overlay when video is paused */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="bg-white bg-opacity-90 rounded-full p-4 shadow-lg opacity-0 hover:opacity-100 transition-opacity">
                    <Play className="h-12 w-12 text-pink-600" />
                  </div>
                </div>
              </div>
              
              {/* Video Info */}
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-2 bg-gradient-to-r from-pink-600 to-amber-600 bg-clip-text text-transparent">
                  Pastacılık Akademisi Tanıtım Videosu
                </h3>
                <p className="text-gray-600 mb-4">
                  Pastacılık dünyasına adım atın! Uzman eğitmenlerimiz, kaliteli eğitim içeriklerimiz ve 
                  başarı hikayelerimizle tanışın. Hayallerinizdeki pastacı olmak için gerekli her şey burada!
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <Badge variant="secondary">Profesyonel Eğitim</Badge>
                  <Badge variant="secondary">Uzman Eğitmenler</Badge>
                  <Badge variant="secondary">Uygulamalı Dersler</Badge>
                  <Badge variant="secondary">Sertifikalı Program</Badge>
                </div>
                <div className="flex gap-4">
                  <Button asChild className="bg-gradient-to-r from-pink-500 to-amber-500 hover:from-pink-600 hover:to-amber-600">
                    <Link href="/courses">Kurslara Kayıt Ol</Link>
                  </Button>
                  <Button variant="outline" onClick={closeVideoModal}>
                    Videoyu Kapat
                  </Button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </div>
    </div>
  )
}