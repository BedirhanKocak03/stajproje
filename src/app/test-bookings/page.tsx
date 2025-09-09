'use client'

import { useState, useEffect } from 'react'
import { useAuth } from '@/contexts/AuthContext'

export default function TestBookings() {
  const { user, loading: authLoading } = useAuth()
  const [bookings, setBookings] = useState<any[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetchBookings = async () => {
    if (!user?.id) {
      setError('No user ID available')
      return
    }
    
    try {
      setLoading(true)
      setError(null)
      console.log('Fetching bookings for user:', user.id)
      
      const response = await fetch(`/api/bookings/user?userId=${user.id}`)
      console.log('Response status:', response.status)
      
      const data = await response.json()
      console.log('Response data:', data)
      
      if (response.ok) {
        setBookings(data.bookings || [])
      } else {
        setError(`Failed to fetch bookings: ${data.error || 'Unknown error'}`)
      }
    } catch (err) {
      console.error('Error fetching bookings:', err)
      setError(`Error: ${(err as Error).message}`)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (user && !authLoading) {
      fetchBookings()
    }
  }, [user, authLoading])

  if (authLoading) {
    return <div>Loading auth...</div>
  }

  if (!user) {
    return <div>Please sign in to test bookings</div>
  }

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Test Bookings API</h1>
      <button 
        onClick={fetchBookings}
        className="bg-blue-500 text-white px-4 py-2 rounded mb-4"
        disabled={loading}
      >
        {loading ? 'Loading...' : 'Refresh Bookings'}
      </button>
      
      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}
      
      <div className="mt-4">
        <h2 className="text-xl font-semibold mb-2">User Info:</h2>
        <p>User ID: {user.id}</p>
        <p>Email: {user.email}</p>
      </div>
      
      <div className="mt-4">
        <h2 className="text-xl font-semibold mb-2">Bookings:</h2>
        {bookings.length === 0 ? (
          <p>No bookings found</p>
        ) : (
          <div className="space-y-4">
            {bookings.map((booking) => (
              <div key={booking.id} className="border p-4 rounded">
                <p><strong>ID:</strong> {booking.id}</p>
                <p><strong>Course:</strong> {booking.courses?.title || 'No course title'}</p>
                <p><strong>Date:</strong> {booking.scheduled_date}</p>
                <p><strong>Time:</strong> {booking.start_time} - {booking.end_time}</p>
                <p><strong>Status:</strong> {booking.status}</p>
                <p><strong>Type:</strong> {booking.type}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}