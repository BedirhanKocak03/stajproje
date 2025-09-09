import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

// Check if we're in browser environment
const isBrowser = typeof window !== 'undefined'

// Enhanced Supabase client with better error handling
export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    autoRefreshToken: true,
    persistSession: isBrowser, // Only persist session in browser
    detectSessionInUrl: false,
    // Enhanced error handling for refresh token issues
    storage: isBrowser ? {
      getItem: (key: string) => {
        try {
          return localStorage.getItem(key)
        } catch (error) {
          console.warn('LocalStorage getItem error:', error)
          return null
        }
      },
      setItem: (key: string, value: string) => {
        try {
          localStorage.setItem(key, value)
        } catch (error) {
          console.warn('LocalStorage setItem error:', error)
        }
      },
      removeItem: (key: string) => {
        try {
          localStorage.removeItem(key)
        } catch (error) {
          console.warn('LocalStorage removeItem error:', error)
        }
      },
    } : undefined, // No storage on server
  },
})

// Export a function to create a new client instance
export function createSupabaseClient() {
  return createClient(supabaseUrl, supabaseAnonKey)
}

// For backwards compatibility, also export as createClient
export { createSupabaseClient as createClient }

export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          email: string
          name: string | null
          role: 'ADMIN' | 'STUDENT'
          avatar_url: string | null
          phone: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          email: string
          name?: string | null
          role?: 'ADMIN' | 'STUDENT'
          avatar_url?: string | null
          phone?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          email?: string
          name?: string | null
          role?: 'ADMIN' | 'STUDENT'
          avatar_url?: string | null
          phone?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      courses: {
        Row: {
          id: string
          title: string
          description: string | null
          price: number
          category: string
          is_online: boolean
          duration_hours: number | null
          max_students: number | null
          image_url: string | null
          created_by: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          title: string
          description?: string | null
          price: number
          category: string
          is_online?: boolean
          duration_hours?: number | null
          max_students?: number | null
          image_url?: string | null
          created_by?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          title?: string
          description?: string | null
          price?: number
          category?: string
          is_online?: boolean
          duration_hours?: number | null
          max_students?: number | null
          image_url?: string | null
          created_by?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      enrollments: {
        Row: {
          id: string
          user_id: string
          course_id: string
          payment_status: 'PENDING' | 'COMPLETED' | 'FAILED' | 'REFUNDED'
          payment_amount: number | null
          stripe_payment_intent_id: string | null
          enrolled_at: string
        }
        Insert: {
          id?: string
          user_id: string
          course_id: string
          payment_status?: 'PENDING' | 'COMPLETED' | 'FAILED' | 'REFUNDED'
          payment_amount?: number | null
          stripe_payment_intent_id?: string | null
          enrolled_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          course_id?: string
          payment_status?: 'PENDING' | 'COMPLETED' | 'FAILED' | 'REFUNDED'
          payment_amount?: number | null
          stripe_payment_intent_id?: string | null
          enrolled_at?: string
        }
      }
      schedules: {
        Row: {
          id: string
          course_id: string
          user_id: string
          enrollment_id: string
          scheduled_date: string
          start_time: string
          end_time: string
          type: 'ONLINE' | 'IN_PERSON'
          status: 'SCHEDULED' | 'COMPLETED' | 'CANCELLED'
          meeting_url: string | null
          notes: string | null
          created_at: string
        }
        Insert: {
          id?: string
          course_id: string
          user_id: string
          enrollment_id: string
          scheduled_date: string
          start_time: string
          end_time: string
          type: 'ONLINE' | 'IN_PERSON'
          status?: 'SCHEDULED' | 'COMPLETED' | 'CANCELLED'
          meeting_url?: string | null
          notes?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          course_id?: string
          user_id?: string
          enrollment_id?: string
          scheduled_date?: string
          start_time?: string
          end_time?: string
          type?: 'ONLINE' | 'IN_PERSON'
          status?: 'SCHEDULED' | 'COMPLETED' | 'CANCELLED'
          meeting_url?: string | null
          notes?: string | null
          created_at?: string
        }
      }
      reviews: {
        Row: {
          id: string
          user_id: string
          course_id: string
          rating: number
          comment: string | null
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          course_id: string
          rating: number
          comment?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          course_id?: string
          rating?: number
          comment?: string | null
          created_at?: string
        }
      }
      certificates: {
        Row: {
          id: string
          user_id: string
          course_id: string
          enrollment_id: string
          pdf_url: string | null
          certificate_number: string | null
          issued_at: string
        }
        Insert: {
          id?: string
          user_id: string
          course_id: string
          enrollment_id: string
          pdf_url?: string | null
          certificate_number?: string | null
          issued_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          course_id?: string
          enrollment_id?: string
          pdf_url?: string | null
          certificate_number?: string | null
          issued_at?: string
        }
      }
      notifications: {
        Row: {
          id: string
          user_id: string
          title: string
          message: string
          type: 'PAYMENT' | 'ENROLLMENT' | 'SCHEDULE' | 'REMINDER' | 'GENERAL'
          is_read: boolean
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          title: string
          message: string
          type: 'PAYMENT' | 'ENROLLMENT' | 'SCHEDULE' | 'REMINDER' | 'GENERAL'
          is_read?: boolean
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          title?: string
          message?: string
          type?: 'PAYMENT' | 'ENROLLMENT' | 'SCHEDULE' | 'REMINDER' | 'GENERAL'
          is_read?: boolean
          created_at?: string
        }
      }
    }
  }
}