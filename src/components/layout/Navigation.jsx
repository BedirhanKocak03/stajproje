'use client'

import { useState, useEffect, useMemo, useCallback } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ClientOnly } from '@/components/ui/client-only'
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { useAuth } from '@/contexts/AuthContext'
import { handleAuthError } from '@/lib/utils'
import { 
  ChefHat, 
  User, 
  LogOut, 
  BookOpen, 
  Calendar, 
  Award, 
  Menu, 
  X, 
  Sparkles,
  Orbit,
  Star,
  Home,
  Phone,
  Info
} from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

// Optimized animation variants
const optimizedVariants = {
  logoRotate: {
    hover: { rotate: 180 },
    transition: { duration: 0.3, ease: "easeInOut" }
  },
  orbitalButton: {
    hover: { scale: 1.05 },
    tap: { scale: 0.95 },
    transition: { duration: 0.2 }
  },
  orbitalMenu: {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { 
      opacity: 1, 
      scale: 1,
      transition: { duration: 0.3, ease: "easeOut" }
    },
    exit: { 
      opacity: 0, 
      scale: 0.8,
      transition: { duration: 0.2 }
    }
  },
  orbitalItem: {
    hidden: { scale: 0, opacity: 0 },
    visible: (i) => ({
      scale: 1,
      opacity: 1,
      transition: {
        delay: i * 0.1,
        duration: 0.3,
        ease: "easeOut"
      }
    }),
    exit: { scale: 0, opacity: 0, transition: { duration: 0.2 } },
    hover: { scale: 1.1, transition: { duration: 0.2 } }
  },
  mobileMenu: {
    hidden: { opacity: 0, height: 0 },
    visible: { 
      opacity: 1, 
      height: 'auto',
      transition: { duration: 0.3 }
    },
    exit: { 
      opacity: 0, 
      height: 0,
      transition: { duration: 0.2 }
    }
  }
}

export function Navigation() {
  const { user, profile, signOut } = useAuth()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isOrbitalMenuOpen, setIsOrbitalMenuOpen] = useState(false)
  const [isMounted, setIsMounted] = useState(false)

  // Ensure component is mounted before rendering dynamic content
  useEffect(() => {
    setIsMounted(true)
  }, [])

  const navLinks = useMemo(() => [
    { href: '/', label: 'Ana Sayfa' },
    { href: '/courses', label: 'Kurslar' },
    { href: '/about', label: 'Hakkımızda' },
    { href: '/contact', label: 'İletişim' },
  ], [])

  // Optimized event handlers with useCallback
  const toggleOrbitalMenu = useCallback(() => {
    setIsOrbitalMenuOpen(prev => !prev)
  }, [])

  const handleSignOut = useCallback(async () => {
    try {
      await signOut()
      // Redirect to home page after successful sign out
      window.location.href = '/'
    } catch (error) {
      console.error('Navigation: Sign out error:', error)
      // Even if there's an error, redirect to home page and clear local state
      window.location.href = '/'
    }
  }, [signOut])

  const closeMobileMenu = useCallback(() => {
    setIsMobileMenuOpen(false)
  }, [])

  const closeOrbitalMenu = useCallback(() => {
    setIsOrbitalMenuOpen(false)
  }, [])

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-pink-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <ClientOnly fallback={
              <div className="bg-gradient-to-r from-pink-500 to-amber-500 p-2 rounded-lg">
                <ChefHat className="h-6 w-6 text-white" />
              </div>
            }>
              <motion.div
                variants={optimizedVariants.logoRotate}
                whileHover="hover"
                className="bg-gradient-to-r from-pink-500 to-amber-500 p-2 rounded-lg"
              >
                <ChefHat className="h-6 w-6 text-white" />
              </motion.div>
            </ClientOnly>
            <span className="text-xl font-bold bg-gradient-to-r from-pink-600 to-amber-600 bg-clip-text text-transparent">
              Pastacılık Akademisi
            </span>
          </Link>

          {/* Optimized Orbital Menu */}
          <div className="hidden md:flex items-center space-x-8 relative">
            <ClientOnly fallback={
              <div className="flex items-center space-x-3">
                <span className="text-sm text-gray-600 font-medium">
                  Menü →
                </span>
                <button
                  className="relative group focus:outline-none"
                  type="button"
                  tabIndex={0}
                  aria-label="Menüyü aç"
                >
                  <div className="w-12 h-12 rounded-full bg-gradient-to-r from-pink-500 via-purple-500 to-amber-500 flex items-center justify-center shadow-lg cursor-pointer overflow-hidden">
                    <Orbit className="h-6 w-6 text-white" aria-hidden="true" />
                  </div>
                </button>
              </div>
            }>
              <div className="flex items-center space-x-3">
                <motion.span 
                  className="text-sm text-gray-600 font-medium"
                  animate={{ 
                    opacity: isOrbitalMenuOpen ? 0 : 1,
                    x: isOrbitalMenuOpen ? -20 : 0 
                  }}
                  transition={{ duration: 0.3 }}
                >
                  Menü →
                </motion.span>
                
                <motion.button
                  onClick={toggleOrbitalMenu}
                  className="relative group focus:outline-none"
                  variants={optimizedVariants.orbitalButton}
                  whileHover="hover"
                  whileTap="tap"
                  type="button"
                  tabIndex={0}
                  aria-label={isOrbitalMenuOpen ? "Menüyü kapat" : "Menüyü aç"}
                >
                  <motion.div
                    className="w-12 h-12 rounded-full bg-gradient-to-r from-pink-500 via-purple-500 to-amber-500 flex items-center justify-center shadow-lg cursor-pointer overflow-hidden"
                    animate={{
                      rotate: isOrbitalMenuOpen ? 180 : 0,
                      boxShadow: isOrbitalMenuOpen 
                        ? '0 0 30px rgba(236, 72, 153, 0.6)'
                        : '0 4px 20px rgba(0, 0, 0, 0.1)'
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    <motion.div
                      animate={{ rotate: isOrbitalMenuOpen ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      {isOrbitalMenuOpen ? (
                        <X className="h-6 w-6 text-white" aria-hidden="true" />
                      ) : (
                        <Orbit className="h-6 w-6 text-white" aria-hidden="true" />
                      )}
                    </motion.div>
                  </motion.div>
                </motion.button>

              {/* Optimized Orbital Menu Items */}
              <AnimatePresence>
                  {isOrbitalMenuOpen && (
                    <motion.div
                      className="absolute top-20 left-1/2 transform -translate-x-1/2 z-50"
                      variants={optimizedVariants.orbitalMenu}
                      initial="hidden"
                      animate="visible"
                      exit="exit"
                    >
                      {/* Ana Sayfa - Top */}
                      <motion.div
                        className="absolute"
                        style={{ left: '0px', top: '-180px' }}
                        custom={0}
                        variants={optimizedVariants.orbitalItem}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        whileHover="hover"
                      >
                        <Link href="/" onClick={closeOrbitalMenu}>
                          <div className="flex flex-col items-center group cursor-pointer">
                            <div className="w-16 h-16 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center shadow-xl cursor-pointer relative overflow-hidden mb-2 hover:scale-110 transition-transform duration-200">
                              <Home className="h-7 w-7 text-white relative z-10" />
                            </div>
                            <div className="bg-white/95 backdrop-blur-sm text-gray-800 px-4 py-2 rounded-full text-base font-semibold shadow-lg border border-gray-200 min-w-[80px] text-center hover:scale-105 transition-transform duration-200">
                              Ana Sayfa
                            </div>
                          </div>
                        </Link>
                      </motion.div>

                      {/* Kurslar - Top Right */}
                      <motion.div
                        className="absolute"
                        style={{ left: '127px', top: '-127px' }}
                        custom={1}
                        variants={optimizedVariants.orbitalItem}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        whileHover="hover"
                      >
                        <Link href="/courses" onClick={closeOrbitalMenu}>
                          <div className="flex flex-col items-center group cursor-pointer">
                            <div className="w-16 h-16 rounded-full bg-gradient-to-r from-green-500 to-teal-500 flex items-center justify-center shadow-xl cursor-pointer relative overflow-hidden mb-2 hover:scale-110 transition-transform duration-200">
                              <BookOpen className="h-7 w-7 text-white relative z-10" />
                            </div>
                            <div className="bg-white/95 backdrop-blur-sm text-gray-800 px-4 py-2 rounded-full text-base font-semibold shadow-lg border border-gray-200 min-w-[80px] text-center hover:scale-105 transition-transform duration-200">
                              Kurslar
                            </div>
                          </div>
                        </Link>
                      </motion.div>

                      {/* Eğitmenler - Right */}
                      <motion.div
                        className="absolute"
                        style={{ left: '180px', top: '0px' }}
                        custom={2}
                        variants={optimizedVariants.orbitalItem}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        whileHover="hover"
                      >
                        <Link href="/instructors" onClick={closeOrbitalMenu}>
                          <div className="flex flex-col items-center group cursor-pointer">
                            <div className="w-16 h-16 rounded-full bg-gradient-to-r from-yellow-500 to-orange-500 flex items-center justify-center shadow-xl cursor-pointer relative overflow-hidden mb-2 hover:scale-110 transition-transform duration-200">
                              <Star className="h-7 w-7 text-white relative z-10" />
                            </div>
                            <div className="bg-white/95 backdrop-blur-sm text-gray-800 px-4 py-2 rounded-full text-base font-semibold shadow-lg border border-gray-200 min-w-[80px] text-center hover:scale-105 transition-transform duration-200">
                              Eğitmenler
                            </div>
                          </div>
                        </Link>
                      </motion.div>

                      {/* Blog - Bottom Right */}
                      <motion.div
                        className="absolute"
                        style={{ left: '127px', top: '127px' }}
                        custom={3}
                        variants={optimizedVariants.orbitalItem}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        whileHover="hover"
                      >
                        <Link href="/blog" onClick={closeOrbitalMenu}>
                          <div className="flex flex-col items-center group cursor-pointer">
                            <div className="w-16 h-16 rounded-full bg-gradient-to-r from-pink-500 to-red-500 flex items-center justify-center shadow-xl cursor-pointer relative overflow-hidden mb-2 hover:scale-110 transition-transform duration-200">
                              <Sparkles className="h-7 w-7 text-white relative z-10" />
                            </div>
                            <div className="bg-white/95 backdrop-blur-sm text-gray-800 px-4 py-2 rounded-full text-base font-semibold shadow-lg border border-gray-200 min-w-[80px] text-center hover:scale-105 transition-transform duration-200">
                              Blog
                            </div>
                          </div>
                        </Link>
                      </motion.div>

                      {/* Hakkımızda - Left */}
                      <motion.div
                        className="absolute"
                        style={{ left: '-180px', top: '0px' }}
                        custom={4}
                        variants={optimizedVariants.orbitalItem}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        whileHover="hover"
                      >
                        <Link href="/about" onClick={closeOrbitalMenu}>
                          <div className="flex flex-col items-center group cursor-pointer">
                            <div className="w-16 h-16 rounded-full bg-gradient-to-r from-indigo-500 to-blue-500 flex items-center justify-center shadow-xl cursor-pointer relative overflow-hidden mb-2 hover:scale-110 transition-transform duration-200">
                              <Info className="h-7 w-7 text-white relative z-10" />
                            </div>
                            <div className="bg-white/95 backdrop-blur-sm text-gray-800 px-4 py-2 rounded-full text-base font-semibold shadow-lg border border-gray-200 min-w-[80px] text-center hover:scale-105 transition-transform duration-200">
                              Hakkımızda
                            </div>
                          </div>
                        </Link>
                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </ClientOnly>
          </div>

          {/* Auth Section */}
          <div className="flex items-center space-x-4">
            <ClientOnly fallback={
              <div className="hidden md:flex items-center space-x-2">
                <button className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50 h-9 px-4 py-2 has-[>svg]:px-3 hover:bg-pink-50" type="button" tabIndex={0}>
                  Giriş Yap
                </button>
                <button className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground shadow-xs hover:bg-primary/90 h-9 px-4 py-2 has-[>svg]:px-3 bg-gradient-to-r from-pink-500 to-amber-500 hover:from-pink-600 hover:to-amber-600" type="button" tabIndex={0}>
                  Üye Ol
                </button>
              </div>
            }>
            {user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <motion.button 
                    className="relative h-8 w-8 rounded-full inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    type="button"
                    tabIndex={0}
                    aria-label="Kullanıcı menüsünü aç"
                  >
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={profile?.avatar_url} alt={profile?.name} />
                      <AvatarFallback>
                        {profile?.name?.charAt(0)?.toUpperCase() || 'U'}
                      </AvatarFallback>
                    </Avatar>
                  </motion.button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56" align="end">
                  <DropdownMenuItem asChild>
                    <Link href="/dashboard" className="flex items-center" onClick={closeMobileMenu}>
                      <User className="mr-2 h-4 w-4" />
                      <span>Panelim</span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/dashboard/courses" className="flex items-center" onClick={closeMobileMenu}>
                      <BookOpen className="mr-2 h-4 w-4" />
                      <span>Kurslarım</span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/dashboard/schedules" className="flex items-center" onClick={closeMobileMenu}>
                      <Calendar className="mr-2 h-4 w-4" />
                      <span>Rezervasyonlarım</span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/dashboard/certificates" className="flex items-center" onClick={closeMobileMenu}>
                      <Award className="mr-2 h-4 w-4" />
                      <span>Sertifikalarım</span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/dashboard/profile" className="flex items-center" onClick={closeMobileMenu}>
                      <User className="mr-2 h-4 w-4" />
                      <span>Profilim</span>
                    </Link>
                  </DropdownMenuItem>
                  {profile?.role === 'ADMIN' && (
                    <DropdownMenuItem asChild>
                      <Link href="/admin" className="flex items-center" onClick={closeMobileMenu}>
                        <ChefHat className="mr-2 h-4 w-4" />
                        <span>Admin Panel</span>
                      </Link>
                    </DropdownMenuItem>
                  )}
                  <DropdownMenuItem onClick={handleSignOut} className="flex items-center text-red-600">
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>Çıkış Yap</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <div className="hidden md:flex items-center space-x-2">
                <Link href="/auth/signin">
                  <motion.button
                    className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50 h-9 px-4 py-2 has-[>svg]:px-3 hover:bg-pink-50"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="button"
                    tabIndex={0}
                    aria-label="Giriş yap"
                  >
                    Giriş Yap
                  </motion.button>
                </Link>
                <Link href="/auth/signup">
                  <motion.button
                    className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground shadow-xs hover:bg-primary/90 h-9 px-4 py-2 has-[>svg]:px-3 bg-gradient-to-r from-pink-500 to-amber-500 hover:from-pink-600 hover:to-amber-600"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="button"
                    tabIndex={0}
                    aria-label="Üye ol"
                  >
                    Üye Ol
                  </motion.button>
                </Link>
              </div>
            )}
            </ClientOnly>

            {/* Mobile menu button */}
            <ClientOnly fallback={
              <button
                className="md:hidden inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50 h-8 rounded-md gap-1.5 px-3 has-[>svg]:px-2.5 hover:bg-pink-50"
                type="button"
                tabIndex={0}
                aria-label="Mobil menüyü aç"
              >
                <Menu className="h-5 w-5" />
              </button>
            }>
              <motion.button
                className="md:hidden inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50 h-8 rounded-md gap-1.5 px-3 has-[>svg]:px-2.5 hover:bg-pink-50"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                type="button"
                tabIndex={0}
                aria-label={isMobileMenuOpen ? "Mobil menüyü kapat" : "Mobil menüyü aç"}
              >
                {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </motion.button>
            </ClientOnly>
          </div>
        </div>

        {/* Optimized Mobile Navigation */}
        <ClientOnly>
          <AnimatePresence>
            {isMobileMenuOpen && (
              <motion.div
                variants={optimizedVariants.mobileMenu}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="md:hidden border-t border-pink-100"
              >
                <div className="py-4 space-y-2">
                  {navLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="block px-3 py-2 text-gray-700 hover:text-pink-600 hover:bg-pink-50 rounded-md transition-colors"
                      onClick={closeMobileMenu}
                    >
                      {link.label}
                    </Link>
                  ))}
                  {!user && (
                    <div className="pt-2 space-y-2">
                      <Link
                        href="/auth/signin"
                        className="block px-3 py-2 text-gray-700 hover:text-pink-600 hover:bg-pink-50 rounded-md transition-colors"
                        onClick={closeMobileMenu}
                      >
                        Giriş Yap
                      </Link>
                      <Link
                        href="/auth/signup"
                        className="block px-3 py-2 bg-gradient-to-r from-pink-500 to-amber-500 text-white rounded-md transition-colors"
                        onClick={closeMobileMenu}
                      >
                        Üye Ol
                      </Link>
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </ClientOnly>
      </div>
    </nav>
  )
}