'use client'

import { useState, useEffect } from 'react'

export default function TestDatabase() {
  const [data, setData] = useState<any>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetchData = async () => {
    try {
      setLoading(true)
      setError(null)
      
      const response = await fetch('/api/test-db')
      const result = await response.json()
      
      if (response.ok) {
        setData(result)
      } else {
        setError(`Failed: ${result.error}`)
      }
    } catch (err) {
      setError(`Error: ${(err as Error).message}`)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Database Test</h1>
      <button 
        onClick={fetchData}
        className="bg-blue-500 text-white px-4 py-2 rounded mb-4"
        disabled={loading}
      >
        {loading ? 'Testing...' : 'Test Database'}
      </button>
      
      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}
      
      {data && (
        <div className="space-y-6">
          <div>
            <h2 className="text-xl font-semibold mb-2">Profiles:</h2>
            {data.profiles.length === 0 ? (
              <p>No profiles found</p>
            ) : (
              <div className="space-y-2">
                {data.profiles.map((profile: any) => (
                  <div key={profile.id} className="border p-2 rounded">
                    <p><strong>ID:</strong> {profile.id}</p>
                    <p><strong>Email:</strong> {profile.email}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
          
          <div>
            <h2 className="text-xl font-semibold mb-2">Schedules:</h2>
            {data.schedules.length === 0 ? (
              <p>No schedules found</p>
            ) : (
              <div className="space-y-2">
                {data.schedules.map((schedule: any) => (
                  <div key={schedule.id} className="border p-2 rounded">
                    <p><strong>ID:</strong> {schedule.id}</p>
                    <p><strong>User ID:</strong> {schedule.user_id}</p>
                    <p><strong>Course ID:</strong> {schedule.course_id}</p>
                    <p><strong>Date:</strong> {schedule.scheduled_date}</p>
                    <p><strong>Status:</strong> {schedule.status}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
          
          <div>
            <h2 className="text-xl font-semibold mb-2">Courses:</h2>
            {data.courses.length === 0 ? (
              <p>No courses found</p>
            ) : (
              <div className="space-y-2">
                {data.courses.map((course: any) => (
                  <div key={course.id} className="border p-2 rounded">
                    <p><strong>ID:</strong> {course.id}</p>
                    <p><strong>Title:</strong> {course.title}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}