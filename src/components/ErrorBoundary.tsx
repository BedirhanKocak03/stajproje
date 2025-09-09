'use client'

import React, { Component, ErrorInfo, ReactNode } from 'react'
import { handleAuthError } from '@/lib/utils'

interface Props {
  children: ReactNode
}

interface State {
  hasError: boolean
  error: Error | null
}

class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null
  }

  public static getDerivedStateFromError(error: Error): State {
    // Update state so the next render will show the fallback UI
    return { hasError: true, error }
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo)
    
    // Handle authentication errors
    if (
      error.message?.includes('refresh') ||
      error.message?.includes('token') ||
      error.message?.includes('Invalid Refresh Token') ||
      error.message?.includes('Refresh Token Not Found')
    ) {
      console.log('🔄 Authentication error caught in ErrorBoundary')
      handleAuthError(error)
    }
  }

  public render() {
    if (this.state.hasError) {
      // Check if it's an auth error
      const isAuthError = 
        this.state.error?.message?.includes('refresh') ||
        this.state.error?.message?.includes('token') ||
        this.state.error?.message?.includes('Invalid Refresh Token') ||
        this.state.error?.message?.includes('Refresh Token Not Found')

      if (isAuthError) {
        return (
          <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-amber-50 flex items-center justify-center">
            <div className="max-w-md mx-auto text-center p-8">
              <div className="bg-gradient-to-r from-pink-500 to-amber-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-2xl">🔄</span>
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Oturum Yenileniyor</h2>
              <p className="text-gray-600 mb-4">
                Oturumunuz yenileniyor. Lütfen bekleyin...
              </p>
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-pink-600 mx-auto"></div>
            </div>
          </div>
        )
      }

      return (
        <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-amber-50 flex items-center justify-center">
          <div className="max-w-md mx-auto text-center p-8">
            <div className="bg-gradient-to-r from-red-500 to-pink-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-white text-2xl">⚠️</span>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Bir Hata Oluştu</h2>
            <p className="text-gray-600 mb-4">
              Beklenmeyen bir hata oluştu. Lütfen sayfayı yenileyin.
            </p>
            <button
              onClick={() => window.location.reload()}
              className="bg-gradient-to-r from-pink-500 to-amber-500 text-white px-6 py-2 rounded-lg hover:from-pink-600 hover:to-amber-600 transition-colors"
            >
              Sayfayı Yenile
            </button>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}

export default ErrorBoundary