'use client'

import { useAuth } from '@/contexts/AuthContext'
import { Button } from '@/components/ui/button'
import { forceLogout } from '@/lib/auth-utils'

export default function AuthDebugPage() {
  const { user, profile, loading } = useAuth()

  const handleForceLogout = async () => {
    await forceLogout()
    window.location.href = '/'
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-2xl mx-auto bg-white rounded-lg shadow p-6">
        <h1 className="text-2xl font-bold mb-6">🔍 Authentication Debug Page</h1>
        
        <div className="space-y-4">
          <div className="bg-gray-100 p-4 rounded">
            <h3 className="font-semibold mb-2">Current Auth State:</h3>
            <div className="space-y-2 text-sm">
              <p><strong>Loading:</strong> {loading ? '✅ Yes' : '❌ No'}</p>
              <p><strong>User exists:</strong> {user ? '✅ Yes' : '❌ No'}</p>
              <p><strong>User email:</strong> {user?.email || '❌ None'}</p>
              <p><strong>Profile exists:</strong> {profile ? '✅ Yes' : '❌ No'}</p>
              <p><strong>Profile name:</strong> {profile?.name || '❌ None'}</p>
              <p><strong>Profile role:</strong> {profile?.role || '❌ None'}</p>
            </div>
          </div>

          <div className="bg-blue-100 p-4 rounded">
            <h3 className="font-semibold mb-2">What should you see?</h3>
            <div className="text-sm">
              <p>✅ <strong>Correct state (no auto-login):</strong></p>
              <ul className="list-disc list-inside ml-4 space-y-1">
                <li>Loading: No</li>
                <li>User exists: No</li>
                <li>Profile exists: No</li>
                <li>Navigation shows: "Giriş Yap" and "Üye Ol" buttons</li>
              </ul>
            </div>
          </div>

          <div className="bg-red-100 p-4 rounded">
            <h3 className="font-semibold mb-2">❌ If you see unwanted login:</h3>
            <div className="text-sm mb-4">
              <p>If any user data appears above when you didn't log in manually, click the button below:</p>
            </div>
            <Button 
              onClick={handleForceLogout}
              className="bg-red-600 hover:bg-red-700 text-white"
            >
              🧹 Force Complete Logout
            </Button>
          </div>

          <div className="bg-green-100 p-4 rounded">
            <h3 className="font-semibold mb-2">Navigation Test:</h3>
            <div className="space-y-2">
              <p className="text-sm">Check the navigation bar above. You should see:</p>
              <ul className="list-disc list-inside ml-4 text-sm space-y-1">
                <li>No user avatar</li>
                <li>"Giriş Yap" (Sign In) button</li>
                <li>"Üye Ol" (Sign Up) button</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}