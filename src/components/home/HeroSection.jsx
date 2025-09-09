'use client'

import { memo } from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, Play } from 'lucide-react'

// Optimized animation variants
const heroVariants = {
  textContainer: {
    hidden: { opacity: 0, x: -30 },
    visible: { 
      opacity: 1, 
      x: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  },
  imageContainer: {
    hidden: { opacity: 0, x: 30 },
    visible: { 
      opacity: 1, 
      x: 0,
      transition: { duration: 0.6, delay: 0.2, ease: "easeOut" }
    }
  }
}

export const HeroSection = memo(function HeroSection() {
  return (
    <section className="relative py-20 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-pink-500/10 via-transparent to-amber-500/10" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            variants={heroVariants.textContainer}
            initial="hidden"
            animate="visible"
            className="text-center lg:text-left"
          >
            <div className="inline-flex items-center bg-pink-100 text-pink-800 px-4 py-2 rounded-full text-sm font-medium mb-6">
              🎂 Türkiye'nin En İyi Pastacılık Akademisi
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
              Pastacılık
              <span className="bg-gradient-to-r from-pink-600 to-amber-600 bg-clip-text text-transparent"> Sanatını </span>
              Öğrenin
            </h1>
            
            <p className="text-lg sm:text-xl text-gray-600 mb-8 max-w-2xl">
              Profesyonel pastry şeflerinden öğrenin, kendi pastanelerinizi açın. 
              Online ve yüz yüze eğitim seçenekleriyle hayallerinizi gerçeğe dönüştürün.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button size="lg" asChild className="bg-gradient-to-r from-pink-500 to-amber-500 hover:from-pink-600 hover:to-amber-600 text-white px-8 transition-all duration-300">
                <Link href="/courses">
                  Kurslara Başla
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              
              <Button size="lg" variant="outline" className="border-gray-300 hover:bg-gray-50 transition-colors duration-300">
                <Play className="mr-2 h-5 w-5" />
                Tanıtım Videosu
              </Button>
            </div>
          </motion.div>
          
          <motion.div
            variants={heroVariants.imageContainer}
            initial="hidden"
            animate="visible"
            className="relative"
          >
            <div className="relative h-[500px] lg:h-[600px] rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                alt="Pastry making"
                fill
                className="object-cover"
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
                quality={85}
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
})