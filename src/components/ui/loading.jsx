'use client'

import { memo } from 'react'

// Optimized loading skeleton components
export const LoadingSkeleton = memo(function LoadingSkeleton({ className = '', width = '100%', height = '20px' }) {
  return (
    <div 
      className={`animate-pulse bg-gray-200 rounded ${className}`}
      style={{ width, height }}
    />
  )
})

export const CourseCardSkeleton = memo(function CourseCardSkeleton() {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden">
      <LoadingSkeleton height="200px" className="w-full" />
      <div className="p-6 space-y-4">
        <LoadingSkeleton height="24px" className="w-3/4" />
        <LoadingSkeleton height="16px" className="w-full" />
        <LoadingSkeleton height="16px" className="w-5/6" />
        <div className="flex justify-between items-center pt-4">
          <LoadingSkeleton height="20px" width="80px" />
          <LoadingSkeleton height="36px" width="120px" />
        </div>
      </div>
    </div>
  )
})

export const PageLoader = memo(function PageLoader() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-50 via-white to-amber-50">
      <div className="text-center">
        <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-pink-600 mx-auto mb-4"></div>
        <p className="text-gray-600">Yükleniyor...</p>
      </div>
    </div>
  )
})

export const SmallLoader = memo(function SmallLoader({ className = '' }) {
  return (
    <div className={`animate-spin rounded-full h-4 w-4 border-b-2 border-current ${className}`} />
  )
})