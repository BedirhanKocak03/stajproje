'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Star, Edit, Trash2, MessageSquare } from 'lucide-react'
import { useAuth } from '@/contexts/AuthContext'
import { toast } from 'sonner'
import { formatDate } from '@/lib/utils'

interface ReviewsSectionProps {
  courseId: string
}

interface Review {
  id: string
  rating: number
  comment?: string
  created_at: string
  user_id: string
  profiles?: {
    first_name: string
    last_name: string
  }
}

interface Stats {
  averageRating: number
  totalReviews: number
  ratingDistribution: Record<number, number>
}

interface StarRatingProps {
  rating: number
  onRatingChange?: (rating: number) => void
  readonly?: boolean
}

export function ReviewsSection({ courseId }: ReviewsSectionProps) {
  const { user } = useAuth()
  const [reviews, setReviews] = useState<Review[]>([])
  const [stats, setStats] = useState<Stats>({
    averageRating: 0,
    totalReviews: 0,
    ratingDistribution: { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 }
  })
  const [loading, setLoading] = useState(true)
  const [showReviewForm, setShowReviewForm] = useState(false)
  const [newReview, setNewReview] = useState({
    rating: 0,
    comment: ''
  })
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    if (courseId) {
      fetchReviews()
    }
  }, [courseId])

  const fetchReviews = async () => {
    try {
      setLoading(true)
      const response = await fetch(`/api/reviews?courseId=${courseId}`)
      if (response.ok) {
        const data = await response.json()
        setReviews(data.reviews)
        setStats(data.stats)
      }
    } catch (error) {
      console.error('Error fetching reviews:', error)
      toast.error('Yorumlar yüklenirken hata oluştu')
    } finally {
      setLoading(false)
    }
  }

  const submitReview = async () => {
    if (!user) {
      toast.error('Yorum yapabilmek için giriş yapmalısınız')
      return
    }

    if (newReview.rating === 0) {
      toast.error('Lütfen bir puan verin')
      return
    }

    try {
      setSubmitting(true)
      const response = await fetch('/api/reviews', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          courseId,
          userId: user.id,
          rating: newReview.rating,
          comment: newReview.comment
        })
      })

      if (response.ok) {
        toast.success('Yorumunuz başarıyla eklendi')
        setNewReview({ rating: 0, comment: '' })
        setShowReviewForm(false)
        fetchReviews()
      } else {
        const error = await response.json()
        toast.error(error.error || 'Yorum eklenirken hata oluştu')
      }
    } catch (error) {
      console.error('Error submitting review:', error)
      toast.error('Yorum eklenirken hata oluştu')
    } finally {
      setSubmitting(false)
    }
  }

  const StarRating = ({ rating, onRatingChange, readonly = false }: StarRatingProps) => {
    return (
      <div className="flex space-x-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            onClick={() => !readonly && onRatingChange?.(star)}
            className={`${
              star <= rating 
                ? 'text-yellow-400' 
                : 'text-gray-300'
            } ${readonly ? 'cursor-default' : 'hover:text-yellow-400 cursor-pointer'} transition-colors`}
            disabled={readonly}
          >
            <Star className="h-5 w-5 fill-current" />
          </button>
        ))}
      </div>
    )
  }

  const RatingDistribution = () => {
    const maxCount = Math.max(...Object.values(stats.ratingDistribution))
    
    return (
      <div className="space-y-2">
        {[5, 4, 3, 2, 1].map((rating) => {
          const count = (stats.ratingDistribution as Record<number, number>)[rating] || 0
          const percentage = stats.totalReviews > 0 ? (count / stats.totalReviews) * 100 : 0
          
          return (
            <div key={rating} className="flex items-center space-x-2 text-sm">
              <span className="w-3">{rating}</span>
              <Star className="h-4 w-4 text-yellow-400 fill-current" />
              <div className="flex-1 bg-gray-200 rounded-full h-2">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${percentage}%` }}
                  transition={{ duration: 0.5, delay: (5 - rating) * 0.1 }}
                  className="bg-yellow-400 h-2 rounded-full"
                />
              </div>
              <span className="w-8 text-gray-600">{count}</span>
            </div>
          )
        })}
      </div>
    )
  }

  if (loading) {
    return (
      <Card className="bg-white/70 backdrop-blur-sm border-0 shadow-lg">
        <CardContent className="p-6">
          <div className="animate-pulse space-y-4">
            <div className="h-4 bg-gray-200 rounded w-1/4"></div>
            <div className="space-y-2">
              <div className="h-4 bg-gray-200 rounded"></div>
              <div className="h-4 bg-gray-200 rounded w-3/4"></div>
            </div>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="bg-white/70 backdrop-blur-sm border-0 shadow-lg">
      <CardHeader className="">
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <MessageSquare className="h-5 w-5" />
            <span>Değerlendirmeler ({stats.totalReviews})</span>
          </div>
          {user && (
            <Button 
              onClick={() => setShowReviewForm(!showReviewForm)}
              variant="outline"
              size="sm"
              className=""
            >
              Yorum Yap
            </Button>
          )}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Rating Overview */}
        <div className="grid md:grid-cols-2 gap-6">
          <div className="text-center">
            <div className="text-4xl font-bold text-gray-900 mb-2">
              {stats.averageRating.toFixed(1)}
            </div>
            <StarRating rating={Math.round(stats.averageRating)} readonly onRatingChange={() => {}} />
            <p className="text-sm text-gray-600 mt-2">
              {stats.totalReviews} değerlendirme
            </p>
          </div>
          <div>
            <RatingDistribution />
          </div>
        </div>

        {/* Review Form */}
        <AnimatePresence>
          {showReviewForm && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="border-t pt-6"
            >
              <div className="space-y-4">
                <div>
                  <Label htmlFor="rating" className="">Puanınız</Label>
                  <StarRating 
                    rating={newReview.rating}
                    onRatingChange={(rating: number) => setNewReview(prev => ({ ...prev, rating }))}
                  />
                </div>
                <div>
                  <Label htmlFor="comment" className="">Yorumunuz</Label>
                  <Textarea
                    id="comment"
                    placeholder="Kurs hakkındaki düşüncelerinizi paylaşın..."
                    value={newReview.comment}
                    onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setNewReview(prev => ({ ...prev, comment: e.target.value }))}
                    className="mt-1"
                  />
                </div>
                <div className="flex space-x-2">
                  <Button 
                    onClick={submitReview}
                    disabled={submitting || newReview.rating === 0}
                    className="bg-gradient-to-r from-pink-500 to-amber-500 text-white"
                    variant="default"
                    size="default"
                  >
                    {submitting ? 'Gönderiliyor...' : 'Yorum Gönder'}
                  </Button>
                  <Button 
                    variant="outline" 
                    onClick={() => setShowReviewForm(false)}
                    className=""
                    size="default"
                  >
                    İptal
                  </Button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Reviews List */}
        <div className="border-t pt-6 space-y-4">
          {reviews.length > 0 ? (
            reviews.map((review) => (
              <motion.div
                key={review.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="border-b pb-4 last:border-b-0"
              >
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <div className="flex items-center space-x-2 mb-1">
                      <span className="font-semibold text-gray-900">
                        {review.profiles?.first_name} {review.profiles?.last_name}
                      </span>
                      <StarRating rating={review.rating} readonly onRatingChange={() => {}} />
                    </div>
                    <p className="text-sm text-gray-600">
                      {formatDate(review.created_at)}
                    </p>
                  </div>
                  {user && user.id === review.user_id && (
                    <div className="flex space-x-1">
                      <Button variant="ghost" size="sm" className="">
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  )}
                </div>
                {review.comment && (
                  <p className="text-gray-700 leading-relaxed">
                    {review.comment}
                  </p>
                )}
              </motion.div>
            ))
          ) : (
            <div className="text-center py-8">
              <MessageSquare className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">Henüz hiç değerlendirme yapılmamış.</p>
              <p className="text-sm text-gray-500">İlk değerlendirmeyi siz yapın!</p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}