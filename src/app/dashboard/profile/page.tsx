'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { useAuth } from '@/contexts/AuthContext'
import { User, Mail, Phone, Calendar, Settings, Save } from 'lucide-react'
import { toast } from 'sonner'

export default function ProfilePage() {
  const { user, profile, loading, updateProfile } = useAuth()
  const [editMode, setEditMode] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    avatar_url: ''
  })
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    if (profile) {
      setFormData({
        name: profile.name || '',
        phone: profile.phone || '',
        avatar_url: profile.avatar_url || ''
      })
    }
  }, [profile])

  const handleSave = async () => {
    if (!user) return
    
    try {
      setSaving(true)
      await updateProfile(formData)
      setEditMode(false)
      toast.success('Profil başarıyla güncellendi!')
    } catch (error) {
      console.error('Error updating profile:', error)
      toast.error('Profil güncellenirken hata oluştu')
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-amber-50 pt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center justify-center h-64">
            <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-pink-500"></div>
          </div>
        </div>
      </div>
    )
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-amber-50 pt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center py-16">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Giriş Gerekli</h1>
            <p className="text-gray-600 mb-6">Profilinizi görüntülemek için giriş yapmalısınız.</p>
            <Button variant="default" size="default" className="bg-gradient-to-r from-pink-500 to-amber-500">
              <a href="/auth/signin">Giriş Yap</a>
            </Button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-amber-50 pt-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Enhanced Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <div className="bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-3xl p-8 backdrop-blur-sm border border-white/20">
            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-3">
                  Profilim
                </h1>
                <p className="text-gray-600 text-lg">Hesap bilgilerinizi görüntüleyin ve düzenleyin.</p>
              </div>
              <div className="hidden md:block">
                <div className="bg-white/50 rounded-2xl p-6 backdrop-blur-sm">
                  <Button 
                    onClick={() => setEditMode(!editMode)}
                    className="bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg hover:shadow-xl transition-all duration-300"
                    variant="default" 
                    size="default"
                  >
                    <Settings className="h-5 w-5 mr-2" />
                    {editMode ? 'İptal Et' : 'Düzenle'}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Profile Avatar Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-1"
          >
            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-xl">
              <CardContent className="p-8 text-center">
                <div className="relative mb-6">
                  <div className="w-32 h-32 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white text-4xl font-bold mx-auto mb-4">
                    {profile?.name?.[0] || user?.email?.[0] || 'U'}
                  </div>
                  <Badge 
                    variant={profile?.role === 'ADMIN' ? 'default' : 'secondary'}
                    className="absolute -bottom-2 left-1/2 transform -translate-x-1/2"
                  >
                    {profile?.role || 'STUDENT'}
                  </Badge>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {profile?.name || 'İsimsiz Kullanıcı'}
                </h3>
                <p className="text-gray-600 mb-4">{user?.email}</p>
                <div className="text-sm text-gray-500">
                  <p>Üyelik: {new Date(user?.created_at || '').toLocaleDateString('tr-TR')}</p>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Profile Details Card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-2"
          >
            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-xl">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <User className="h-5 w-5 mr-2" />
                  Kişisel Bilgiler
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name">Ad Soyad</Label>
                    {editMode ? (
                      <Input
                        id="name"
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        placeholder="Adınız ve soyadınız"
                      />
                    ) : (
                      <div className="p-3 bg-gray-50 rounded-lg">
                        {profile?.name || 'Belirtilmemiş'}
                      </div>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">E-posta</Label>
                    <div className="p-3 bg-gray-50 rounded-lg flex items-center">
                      <Mail className="h-4 w-4 mr-2 text-gray-500" />
                      {user?.email}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone">Telefon</Label>
                    {editMode ? (
                      <Input
                        id="phone"
                        value={formData.phone}
                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                        placeholder="Telefon numaranız"
                      />
                    ) : (
                      <div className="p-3 bg-gray-50 rounded-lg flex items-center">
                        <Phone className="h-4 w-4 mr-2 text-gray-500" />
                        {profile?.phone || 'Belirtilmemiş'}
                      </div>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="role">Rol</Label>
                    <div className="p-3 bg-gray-50 rounded-lg">
                      <Badge variant={profile?.role === 'ADMIN' ? 'default' : 'secondary'}>
                        {profile?.role === 'ADMIN' ? 'Yönetici' : 'Öğrenci'}
                      </Badge>
                    </div>
                  </div>
                </div>

                {editMode && (
                  <div className="flex gap-4 pt-6 border-t">
                    <Button
                      onClick={handleSave}
                      disabled={saving}
                      className="bg-gradient-to-r from-purple-500 to-pink-500 text-white"
                      variant="default" 
                      size="default"
                    >
                      <Save className="h-4 w-4 mr-2" />
                      {saving ? 'Kaydediliyor...' : 'Kaydet'}
                    </Button>
                    <Button
                      onClick={() => setEditMode(false)}
                      variant="outline"
                      size="default"
                    >
                      İptal
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  )
}