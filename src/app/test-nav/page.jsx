'use client'

import { Navigation } from '@/components/layout/Navigation'
import { AuthProvider } from '@/contexts/AuthContext'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { useState } from 'react'
import { forceLogout } from '@/lib/auth-utils'

export default function TestNavPage() {
  const [clearingSession, setClearingSession] = useState(false)
  
  const handleClearSessions = async () => {
    setClearingSession(true)
    try {
      console.log('🧹 Starting complete session clearing...')
      
      // Use the force logout utility
      await forceLogout()
      
      // Also call the API endpoint
      await fetch('/api/auth/clear-sessions', {
        method: 'POST'
      })
      
      console.log('✅ All sessions cleared successfully')
      
      // Force page reload to ensure clean state
      setTimeout(() => {
        window.location.href = '/'
      }, 500)
      
    } catch (error) {
      console.error('Error clearing sessions:', error)
      // Force reload anyway
      window.location.href = '/'
    } finally {
      setClearingSession(false)
    }
  }
  return (
    <AuthProvider>
      <div className="min-h-screen bg-gray-50">
        <Navigation />
        <div className="pt-20 p-8">
          <h1 className="text-2xl font-bold mb-4">Navigation Test Page</h1>
          <p className="text-gray-600 mb-6">
            This page tests the navigation component functionality.
            Follow these steps to test login and logout:
          </p>
          
          <div className="max-w-4xl space-y-6">
            {/* Sign Up Instructions */}
            <div className="bg-white p-6 rounded-lg shadow">
              <h3 className="font-semibold text-lg mb-3">Step 1: Create a Test Account</h3>
              <ol className="list-decimal list-inside space-y-2">
                <li>Go to the signup page by clicking the button below</li>
                <li>Use email: <code className="bg-gray-100 px-2 py-1 rounded">test@demo.com</code></li>
                <li>Use password: <code className="bg-gray-100 px-2 py-1 rounded">test123456</code></li>
                <li>Enter name: <code className="bg-gray-100 px-2 py-1 rounded">Test User</code></li>
                <li>Click "Üye Ol" (Sign Up)</li>
              </ol>
              <div className="mt-4">
                <Button asChild className="bg-green-600 hover:bg-green-700">
                  <Link href="/auth/signup">Go to Sign Up Page</Link>
                </Button>
              </div>
            </div>

            {/* Login Instructions */}
            <div className="bg-white p-6 rounded-lg shadow">
              <h3 className="font-semibold text-lg mb-3">Step 2: Login with Test Account</h3>
              <ol className="list-decimal list-inside space-y-2">
                <li>Go to the login page by clicking the button below</li>
                <li>Use the same credentials as above</li>
                <li>Click "Giriş Yap" (Sign In)</li>
                <li>You should be redirected to the dashboard</li>
              </ol>
              <div className="mt-4">
                <Button asChild className="bg-blue-600 hover:bg-blue-700">
                  <Link href="/auth/signin">Go to Sign In Page</Link>
                </Button>
              </div>
            </div>

            {/* Navigation Test Instructions */}
            <div className="bg-white p-6 rounded-lg shadow">
              <h3 className="font-semibold text-lg mb-3">Step 3: Test Navigation Menu</h3>
              <ol className="list-decimal list-inside space-y-2">
                <li>After logging in, look for your user avatar in the top navigation</li>
                <li>Click on the user avatar to open the dropdown menu</li>
                <li>Test each menu item:
                  <ul className="list-disc list-inside ml-4 mt-2 space-y-1">
                    <li><strong>Panelim</strong> - Should go to /dashboard</li>
                    <li><strong>Kurslarım</strong> - Should go to /dashboard/courses</li>
                    <li><strong>Rezervasyonlarım</strong> - Should go to /dashboard/schedules</li>
                    <li><strong>Sertifikalarım</strong> - Should go to /dashboard/certificates</li>
                    <li><strong>Profilim</strong> - Should go to /dashboard/profile</li>
                    <li><strong>Çıkış Yap</strong> - Should log you out and redirect to home page</li>
                  </ul>
                </li>
              </ol>
            </div>

            {/* Logout Test Instructions */}
            <div className="bg-white p-6 rounded-lg shadow">
              <h3 className="font-semibold text-lg mb-3">Step 4: Test Logout Functionality</h3>
              <ol className="list-decimal list-inside space-y-2">
                <li>Click on your user avatar in the navigation</li>
                <li>Click "Çıkış Yap" (Sign Out)</li>
                <li>The page should reload and redirect to the home page</li>
                <li>You should no longer see the user avatar, but instead see "Giriş Yap" and "Üye Ol" buttons</li>
                <li>Check the browser console (F12) for any error messages</li>
              </ol>
            </div>

            {/* Quick Access Buttons */}
            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="font-semibold text-lg mb-3">Quick Access</h3>
              <div className="flex flex-wrap gap-3">
                <Button asChild variant="outline">
                  <Link href="/">Home Page</Link>
                </Button>
                <Button asChild variant="outline">
                  <Link href="/dashboard">Dashboard</Link>
                </Button>
                <Button asChild variant="outline">
                  <Link href="/dashboard/profile">Profile</Link>
                </Button>
                <Button asChild variant="outline">
                  <Link href="/dashboard/courses">My Courses</Link>
                </Button>
              </div>
            </div>
            
            {/* Clear Sessions */}
            <div className="bg-red-50 p-6 rounded-lg">
              <h3 className="font-semibold text-lg mb-3">Reset Authentication</h3>
              <p className="text-sm text-gray-600 mb-4">
                If you're seeing an automatic login that you don't want, use this button to completely clear all authentication data.
              </p>
              <Button 
                onClick={handleClearSessions}
                disabled={clearingSession}
                className="bg-red-600 hover:bg-red-700 text-white"
              >
                {clearingSession ? 'Clearing...' : 'Clear All Sessions & Reload'}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </AuthProvider>
  )
}