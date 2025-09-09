'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { useAuth } from '@/contexts/AuthContext'
import { toast } from 'sonner'
import { Eye, EyeOff, ChefHat } from 'lucide-react'
import { supabase } from '@/lib/supabase'

export default function AuthDiagnosePage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [diagnosis, setDiagnosis] = useState<any>(null)
  const [error, setError] = useState<string | null>(null)
  const { signIn } = useAuth()

  const testSupabaseConnection = async () => {
    try {
      setLoading(true)
      setError(null)
      
      // Test basic Supabase connection
      const { data, error } = await supabase
        .from('profiles')
        .select('id')
        .limit(1)
      
      if (error && error.message !== 'The schema must be one of the following: public') {
        setError(`Supabase connection error: ${error.message}`)
      } else {
        setDiagnosis({
          success: true,
          message: 'Supabase connection successful',
          details: data
        })
      }
    } catch (err) {
      setError(`Connection test failed: ${(err as Error).message}`)
    } finally {
      setLoading(false)
    }
  }

  const testDirectSignIn = async () => {
    if (!email || !password) {
      toast.error('Please enter both email and password')
      return
    }
    
    try {
      setLoading(true)
      setError(null)
      
      // Test direct Supabase sign in
      const result = await supabase.auth.signInWithPassword({ 
        email, 
        password 
      })
      
      if (result.error) {
        setError(`Direct sign in failed: ${result.error.message}`)
        setDiagnosis({
          success: false,
          message: 'Direct sign in failed',
          error: result.error.message,
          code: result.error.status
        })
      } else {
        setDiagnosis({
          success: true,
          message: 'Direct sign in successful',
          user: result.data.user,
          session: result.data.session
        })
        toast.success('Direct sign in successful!')
      }
    } catch (err) {
      setError(`Direct sign in error: ${(err as Error).message}`)
    } finally {
      setLoading(false)
    }
  }

  const testContextSignIn = async () => {
    if (!email || !password) {
      toast.error('Please enter both email and password')
      return
    }
    
    try {
      setLoading(true)
      setError(null)
      
      // Test context sign in
      const result = await signIn(email, password)
      
      if (result.error) {
        setError(`Context sign in failed: ${result.error.message}`)
        setDiagnosis({
          success: false,
          message: 'Context sign in failed',
          error: result.error.message
        })
      } else {
        setDiagnosis({
          success: true,
          message: 'Context sign in successful',
          data: result.data
        })
        toast.success('Context sign in successful!')
      }
    } catch (err) {
      setError(`Context sign in error: ${(err as Error).message}`)
    } finally {
      setLoading(false)
    }
  }

  const checkUserExists = async () => {
    if (!email) {
      toast.error('Please enter an email')
      return
    }
    
    try {
      setLoading(true)
      setError(null)
      
      // Check if user exists in auth.users
      const { data, error } = await supabase
        .from('profiles')
        .select('id, email')
        .eq('email', email)
        .single()
      
      if (error) {
        if (error.code === 'PGRST116') {
          setDiagnosis({
            success: true,
            message: 'User not found in profiles table',
            details: 'This might be expected if the user exists in auth but not in profiles'
          })
        } else {
          setError(`User check failed: ${error.message}`)
        }
      } else {
        setDiagnosis({
          success: true,
          message: 'User found in profiles table',
          user: data
        })
      }
    } catch (err) {
      setError(`User check error: ${(err as Error).message}`)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-50 via-white to-amber-50 p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-2xl"
      >
        <Card className="shadow-xl border-0 bg-white/80 backdrop-blur-lg">
          <CardHeader className="text-center space-y-4">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring" }}
              className="bg-gradient-to-r from-pink-500 to-amber-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto"
            >
              <ChefHat className="h-8 w-8 text-white" />
            </motion.div>
            <CardTitle className="text-2xl font-bold bg-gradient-to-r from-pink-600 to-amber-600 bg-clip-text text-transparent">
              Auth Diagnose
            </CardTitle>
            <CardDescription>
              Diagnose authentication issues
            </CardDescription>
          </CardHeader>
          
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Test Credentials</h3>
                
                <div className="space-y-2">
                  <Label htmlFor="email">E-posta</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="ornek@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="password">Şifre</Label>
                  <div className="relative">
                    <Input
                      id="password"
                      type={showPassword ? 'text' : 'password'}
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4 text-gray-400" />
                      ) : (
                        <Eye className="h-4 w-4 text-gray-400" />
                      )}
                    </Button>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-2">
                  <Button
                    onClick={testDirectSignIn}
                    disabled={loading}
                    variant="outline"
                  >
                    Direct Sign In
                  </Button>
                  <Button
                    onClick={testContextSignIn}
                    disabled={loading}
                    variant="outline"
                  >
                    Context Sign In
                  </Button>
                </div>
              </div>
              
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Diagnostic Tests</h3>
                
                <div className="space-y-2">
                  <Button
                    onClick={testSupabaseConnection}
                    disabled={loading}
                    className="w-full"
                    variant="secondary"
                  >
                    Test Supabase Connection
                  </Button>
                  
                  <Button
                    onClick={checkUserExists}
                    disabled={loading}
                    className="w-full"
                    variant="secondary"
                  >
                    Check User Exists
                  </Button>
                </div>
                
                <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                  <h4 className="font-medium mb-2">Results:</h4>
                  {error && (
                    <div className="text-red-600 text-sm">{error}</div>
                  )}
                  {diagnosis && (
                    <div className="text-sm">
                      <div className={diagnosis.success ? 'text-green-600' : 'text-red-600'}>
                        {diagnosis.message}
                      </div>
                      {diagnosis.user && (
                        <div className="mt-2">
                          <p>User ID: {diagnosis.user.id}</p>
                          <p>Email: {diagnosis.user.email}</p>
                        </div>
                      )}
                      {diagnosis.error && (
                        <div className="mt-2 text-red-600">
                          Error: {diagnosis.error}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}