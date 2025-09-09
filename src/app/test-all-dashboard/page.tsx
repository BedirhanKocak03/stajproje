'use client'

import { useState, useEffect } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { Button } from '@/components/ui/button'

interface TestResults {
  success: boolean;
  userId?: string;
  apis?: {
    enrollments: any;
    bookings: any;
    dashboard: any;
  };
  directQueries?: {
    schedules: any;
    profile: any;
  };
  [key: string]: any;
}

export default function TestAllDashboard() {
  const { user } = useAuth()
  const [testResults, setTestResults] = useState<TestResults | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const runAllTests = async () => {
    if (!user?.id) {
      setError('User not logged in')
      return
    }

    setLoading(true)
    setError(null)
    
    try {
      console.log('Running comprehensive dashboard test for user:', user.id)
      
      const response = await fetch(`/api/test-all-dashboard?userId=${user.id}`)
      const data: TestResults = await response.json()
      
      console.log('Comprehensive test results:', data)
      setTestResults(data)
    } catch (err) {
      console.error('Test error:', err)
      setError((err as Error).message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (user?.id) {
      runAllTests()
    }
  }, [user])

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-amber-50 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Comprehensive Dashboard Test</h1>
        
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">
            <strong>Error:</strong> {error}
          </div>
        )}
        
        {user ? (
          <div className="mb-6">
            <p className="mb-4">Logged in as: {user.email} (ID: {user.id})</p>
            <Button onClick={runAllTests} disabled={loading} className="">
              {loading ? 'Running Tests...' : 'Run All Tests Again'}
            </Button>
          </div>
        ) : (
          <div className="bg-yellow-100 border border-yellow-400 text-yellow-700 px-4 py-3 rounded mb-6">
            <p>Please log in to test dashboard functionality.</p>
          </div>
        )}
        
        {testResults && (
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-lg shadow">
              <h2 className="text-xl font-semibold mb-4">API Test Results</h2>
              <pre className="bg-gray-100 p-4 rounded overflow-auto text-sm">
                {JSON.stringify(testResults, null, 2)}
              </pre>
            </div>
            
            {testResults.apis && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-lg shadow">
                  <h3 className="text-lg font-semibold mb-3">Enrollments API</h3>
                  <pre className="bg-gray-100 p-3 rounded overflow-auto text-xs">
                    {JSON.stringify(testResults.apis.enrollments, null, 2)}
                  </pre>
                </div>
                
                <div className="bg-white p-6 rounded-lg shadow">
                  <h3 className="text-lg font-semibold mb-3">Bookings API</h3>
                  <pre className="bg-gray-100 p-3 rounded overflow-auto text-xs">
                    {JSON.stringify(testResults.apis.bookings, null, 2)}
                  </pre>
                </div>
                
                <div className="bg-white p-6 rounded-lg shadow">
                  <h3 className="text-lg font-semibold mb-3">Dashboard API</h3>
                  <pre className="bg-gray-100 p-3 rounded overflow-auto text-xs">
                    {JSON.stringify(testResults.apis.dashboard, null, 2)}
                  </pre>
                </div>
              </div>
            )}
            
            {testResults.directQueries && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-lg shadow">
                  <h3 className="text-lg font-semibold mb-3">Direct Supabase Queries</h3>
                  <pre className="bg-gray-100 p-3 rounded overflow-auto text-xs">
                    {JSON.stringify(testResults.directQueries, null, 2)}
                  </pre>
                </div>
                
                <div className="bg-white p-6 rounded-lg shadow">
                  <h3 className="text-lg font-semibold mb-3">User Profile</h3>
                  <pre className="bg-gray-100 p-3 rounded overflow-auto text-xs">
                    {JSON.stringify(testResults.directQueries?.profile?.data, null, 2)}
                  </pre>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}