"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { useAuth } from "@/contexts/AuthContext"
import Image from "next/image"

export default function Login() {
  const router = useRouter()
  const { login } = useAuth()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")

    try {
      const res = await fetch("https://sport-reservation-api-bootcamp.do.dibimbing.id/api/v1/login", {
        method: "POST",
        headers: { 
          "Accept": "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email,
          password: password,
        }),
      })

      const data = await res.json()
      console.log("API Response:", data)

      if (res.ok) {
        // Use auth context to login
        login(data.token, data.user || { email, name: email })
        
        // Redirect to home page
        router.push("/")
      } else {
        setError(data.message || "Cek kembali email/password")
      }
    } catch (err) {
      console.error("Error saat login:", err)
      setError("Terjadi kesalahan saat login.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl w-full space-y-8">
        <div className="flex flex-col lg:flex-row items-center justify-center gap-20">
          {/* Image Section */}
          <div className="hidden lg:block">
            <Image 
              src="/placeholder.jpg" 
              alt="Sports Activity" 
              width={400} 
              height={500}
              className="rounded-lg shadow-lg"
            />
          </div>
          
          {/* Login Form */}
          <div className="w-full max-w-md">
            <Card>
              <CardHeader className="text-center">
                <CardTitle className="text-3xl font-bold text-gray-900">Login</CardTitle>
                <p className="text-gray-500 text-sm">Login with a registered account</p>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleLogin} className="space-y-4">
                  {error && (
                    <Alert variant="destructive">
                      <AlertDescription>{error}</AlertDescription>
                    </Alert>
                  )}
                  
                  <div>
                    <Input
                      type="email"
                      placeholder="Email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="w-full"
                    />
                  </div>
                  
                  <div>
                    <Input
                      type="password"
                      placeholder="Password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      className="w-full"
                    />
                  </div>
                  
                  <Button
                    type="submit"
                    className="w-full bg-blue-600 hover:bg-blue-700"
                    disabled={loading}
                  >
                    {loading ? "Logging in..." : "Login"}
                  </Button>
                  
                  <p className="text-center text-sm text-gray-600">
                    Don't have an account?{" "}
                    <a 
                      href="/register" 
                      className="text-blue-600 hover:text-blue-800 font-medium"
                    >
                      Register
                    </a>
                  </p>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
