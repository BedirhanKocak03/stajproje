'use client'

import { useState, useEffect } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { Button } from '@/components/ui/button'

export default function TestDashboard() {
  const { user } = useAuth()
  const [testResult, setTestResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const testDataFetch = async () => {
    if (!user?.id) {
      setError('User not logged in')
      return
    }

    setLoading(true)
    setError(null)
    
    try {
      console.log('Fetching test dashboard data for user:', user.id)
      
      const response = await fetch(`/api/test-dashboard?userId=${user.id}`)
      const data = await response.json()
      
      console.log('Test data result:', data)
      setTestResult(data)
    } catch (err) {
      console.error('Test error:', err)
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (user?.id) {
      testDataFetch()
    }
  }, [user])

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-amber-50 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Dashboard Test</h1>
        
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">
            <strong>Error:</strong> {error}
          </div>
        )}
        
        {user ? (
          <div className="mb-6">
            <p className="mb-4">Logged in as: {user.email} (ID: {user.id})</p>
            <Button onClick={testDataFetch} disabled={loading}>
              {loading ? 'Testing...' : 'Run Test Again'}
            </Button>
          </div>
        ) : (
          <div className="bg-yellow-100 border border-yellow-400 text-yellow-700 px-4 py-3 rounded mb-6">
            <p>Please log in to test dashboard data.</p>
          </div>
        )}
        
        {testResult && (
          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-xl font-semibold mb-4">Test Results</h2>
            <pre className="bg-gray-100 p-4 rounded overflow-auto">
              {JSON.stringify(testResult, null, 2)}
            </pre>
          </div>
        )}
      </div>
    </div>
  )
}