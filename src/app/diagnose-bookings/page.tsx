'use client'

import { useState, useEffect } from 'react'
import { useAuth } from '@/contexts/AuthContext'

export default function DiagnoseBookings() {
  const { user, loading: authLoading } = useAuth()
  const [diagnosis, setDiagnosis] = useState<any>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const runDiagnosis = async () => {
    if (!user?.id) {
      setError('No user ID available')
      return
    }
    
    try {
      setLoading(true)
      setError(null)
      console.log('Running diagnosis for user:', user.id)
      
      const response = await fetch(`/api/diagnose-bookings?userId=${user.id}`)
      console.log('Response status:', response.status)
      
      const data = await response.json()
      console.log('Response data:', data)
      
      if (response.ok) {
        setDiagnosis(data)
      } else {
        setError(`Failed to run diagnosis: ${data.error || 'Unknown error'}`)
      }
    } catch (err) {
      console.error('Error running diagnosis:', err)
      setError(`Error: ${(err as Error).message}`)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (user && !authLoading) {
      runDiagnosis()
    }
  }, [user, authLoading])

  if (authLoading) {
    return <div className="p-8">Loading auth...</div>
  }

  if (!user) {
    return <div className="p-8">Please sign in to diagnose bookings</div>
  }

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Bookings Diagnosis</h1>
      
      <div className="mb-6">
        <button 
          onClick={runDiagnosis}
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
          disabled={loading}
        >
          {loading ? 'Running Diagnosis...' : 'Run Diagnosis'}
        </button>
      </div>
      
      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">
          <strong>Error:</strong> {error}
        </div>
      )}
      
      {diagnosis && (
        <div className="space-y-6">
          <div className="bg-white shadow rounded-lg p-6">
            <h2 className="text-xl font-semibold mb-4">User Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <p className="text-sm text-gray-600">User ID</p>
                <p className="font-medium">{diagnosis.user.id}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Email</p>
                <p className="font-medium">{diagnosis.user.email}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Name</p>
                <p className="font-medium">{diagnosis.user.name || 'Not set'}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white shadow rounded-lg p-6">
            <h2 className="text-xl font-semibold mb-4">Booking Statistics</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-blue-50 p-4 rounded-lg">
                <p className="text-sm text-gray-600">Total Bookings</p>
                <p className="text-3xl font-bold text-blue-600">{diagnosis.totalCount}</p>
              </div>
              <div className="bg-green-50 p-4 rounded-lg">
                <p className="text-sm text-gray-600">Upcoming Bookings</p>
                <p className="text-3xl font-bold text-green-600">{diagnosis.upcomingCount}</p>
              </div>
              <div className="bg-purple-50 p-4 rounded-lg">
                <p className="text-sm text-gray-600">Past Bookings</p>
                <p className="text-3xl font-bold text-purple-600">{diagnosis.pastCount}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white shadow rounded-lg p-6">
            <h2 className="text-xl font-semibold mb-4">All Bookings ({diagnosis.allSchedules.length})</h2>
            {diagnosis.allSchedules.length === 0 ? (
              <p className="text-gray-600">No bookings found for this user.</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Course</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Time</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {diagnosis.allSchedules.map((schedule: any) => (
                      <tr key={schedule.id}>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{schedule.id.substring(0, 8)}...</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {schedule.courses?.title || schedule.course_id || 'No course'}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{schedule.scheduled_date}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {schedule.start_time} - {schedule.end_time}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full 
                            ${schedule.status === 'SCHEDULED' ? 'bg-green-100 text-green-800' : ''}
                            ${schedule.status === 'COMPLETED' ? 'bg-blue-100 text-blue-800' : ''}
                            ${schedule.status === 'CANCELLED' ? 'bg-red-100 text-red-800' : ''}`}>
                            {schedule.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{schedule.type}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}