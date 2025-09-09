'use client'

import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'

export default function TestAuthConfig() {
  const [config, setConfig] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const checkAuthConfig = async () => {
      try {
        // Check if Supabase client is properly configured
        console.log('Supabase URL:', supabase.auth.apiURL)
        
        // Try to get current session
        const { data: { session }, error: sessionError } = await supabase.auth.getSession()
        
        setConfig({
          url: supabase.auth.apiURL,
          session: session,
          sessionError: sessionError
        })
      } catch (err) {
        setError(`Error checking auth config: ${(err as Error).message}`)
      } finally {
        setLoading(false)
      }
    }

    checkAuthConfig()
  }, [])

  if (loading) {
    return <div className="p-8">Loading auth configuration...</div>
  }

  return (
    <div className="p-8 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Auth Configuration Test</h1>
      
      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">
          {error}
        </div>
      )}
      
      {config && (
        <div className="bg-white shadow rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-4">Configuration Details</h2>
          <div className="space-y-4">
            <div>
              <p className="text-sm text-gray-600">API URL</p>
              <p className="font-mono text-sm">{config.url}</p>
            </div>
            
            <div>
              <p className="text-sm text-gray-600">Session Status</p>
              <p>{config.session ? 'Active session found' : 'No active session'}</p>
            </div>
            
            {config.sessionError && (
              <div>
                <p className="text-sm text-gray-600">Session Error</p>
                <p className="text-red-600">{config.sessionError.message}</p>
              </div>
            )}
            
            {config.session && (
              <div>
                <p className="text-sm text-gray-600">Session Details</p>
                <pre className="bg-gray-100 p-4 rounded text-sm overflow-x-auto">
                  {JSON.stringify(config.session, null, 2)}
                </pre>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}