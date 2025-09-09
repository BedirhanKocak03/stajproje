'use client'

import { useState } from 'react'
import { useAuth } from '@/contexts/AuthContext'

export default function CreateTestBooking() {
  const { user } = useAuth()
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<any>(null)
  const [error, setError] = useState<string | null>(null)

  const createTestBooking = async () => {
    if (!user?.id) {
      setError('You must be logged in to create a test booking')
      return
    }
    
    try {
      setLoading(true)
      setError(null)
      
      const response = await fetch('/api/create-test-booking', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          userId: user.id
        })
      })
      
      const data = await response.json()
      
      if (response.ok) {
        setResult(data)
      } else {
        setError(`Failed to create test booking: ${data.error}`)
      }
    } catch (err) {
      setError(`Error: ${(err as Error).message}`)
    } finally {
      setLoading(false)
    }
  }

  if (!user) {
    return <div className="p-8">Please sign in to create a test booking</div>
  }

  return (
    <div className="p-8 max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Create Test Booking</h1>
      
      <div className="bg-white shadow rounded-lg p-6 mb-6">
        <h2 className="text-xl font-semibold mb-4">User Information</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div>
            <p className="text-sm text-gray-600">User ID</p>
            <p className="font-medium">{user.id}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Email</p>
            <p className="font-medium">{user.email}</p>
          </div>
        </div>
        
        <button
          onClick={createTestBooking}
          disabled={loading}
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded disabled:opacity-50"
        >
          {loading ? 'Creating...' : 'Create Test Booking'}
        </button>
      </div>
      
      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">
          <strong>Error:</strong> {error}
        </div>
      )}
      
      {result && (
        <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded">
          <strong>Success:</strong> {result.message}
          <div className="mt-2 text-sm">
            <p>Booking ID: {result.booking?.id}</p>
            <p>Course: {result.booking?.courses?.title || result.booking?.course_id}</p>
            <p>Date: {result.booking?.scheduled_date}</p>
            <p>Status: {result.booking?.status}</p>
          </div>
        </div>
      )}
    </div>
  )
}