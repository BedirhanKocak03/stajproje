'use client'

import { useState, useEffect } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { Button } from '@/components/ui/button'

export default function TestSchedules() {
  const { user } = useAuth()
  const [testResult, setTestResult] = useState<any>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const testSchedulesAccess = async () => {
    setLoading(true)
    setError(null)
    
    try {
      console.log('Testing schedules access...')
      
      // Test 1: General schedules access
      const generalResponse = await fetch('/api/test-schedules')
      const generalData = await generalResponse.json()
      
      console.log('General test result:', generalData)
      
      // Test 2: User-specific schedules (if user is logged in)
      let userData = null
      if (user?.id) {
        const userResponse = await fetch(`/api/test-user-schedules?userId=${user.id}`)
        userData = await userResponse.json()
        console.log('User test result:', userData)
      }
      
      setTestResult({
        general: generalData,
        user: userData
      })
    } catch (err) {
      console.error('Test error:', err)
      setError('Test failed: ' + (err as Error).message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    testSchedulesAccess()
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-amber-50 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Schedules Database Test</h1>
        
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">
            <strong>Error:</strong> {error}
          </div>
        )}
        
        <div className="mb-6">
          <Button onClick={testSchedulesAccess} disabled={loading}>
            {loading ? 'Testing...' : 'Run Test Again'}
          </Button>
        </div>
        
        {user && (
          <div className="bg-blue-100 border border-blue-400 text-blue-700 px-4 py-3 rounded mb-6">
            <p>Logged in as: {user.email} (ID: {user.id})</p>
          </div>
        )}
        
        {testResult && (
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-lg shadow">
              <h2 className="text-xl font-semibold mb-4">General Database Test</h2>
              <pre className="bg-gray-100 p-4 rounded overflow-auto text-sm">
                {JSON.stringify(testResult.general, null, 2)}
              </pre>
            </div>
            
            {testResult.user && (
              <div className="bg-white p-6 rounded-lg shadow">
                <h2 className="text-xl font-semibold mb-4">User-Specific Test</h2>
                <pre className="bg-gray-100 p-4 rounded overflow-auto text-sm">
                  {JSON.stringify(testResult.user, null, 2)}
                </pre>
              </div>
            )}
          </div>
        )}
        
        {!testResult && !error && !loading && (
          <div className="text-center py-8">
            <p>Click "Run Test" to check database access.</p>
          </div>
        )}
      </div>
    </div>
  )
}