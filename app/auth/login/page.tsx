"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { AnimatedCard } from "@/components/ui/animated-card"
import { GradientText } from "@/components/ui/gradient-text"
import { FloatingElements } from "@/components/ui/floating-elements"
import { Eye, EyeOff, ArrowLeft, Sparkles, Zap } from "lucide-react"

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")

    const formData = new FormData(e.currentTarget)
    const email = formData.get("email") as string
    const password = formData.get("password") as string

    // Simulasi login dengan data dummy
    setTimeout(() => {
      if (email === "jobseeker@test.com" && password === "password") {
        localStorage.setItem(
          "user",
          JSON.stringify({
            id: "1",
            email: "jobseeker@test.com",
            name: "John Doe",
            role: "job_seeker",
            username: "johndoe",
          }),
        )
        router.push("/dashboard")
      } else if (email === "umkm@test.com" && password === "password") {
        localStorage.setItem(
          "user",
          JSON.stringify({
            id: "2",
            email: "umkm@test.com",
            name: "Toko Berkah",
            role: "umkm",
            username: "tokoberkah",
          }),
        )
        router.push("/dashboard")
      } else {
        setError("Email atau password salah")
      }
      setIsLoading(false)
    }, 1000)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-indigo-100 flex items-center justify-center p-4 relative overflow-hidden">
      <FloatingElements />

      <div className="w-full max-w-md relative z-10">
        <div className="mb-6 animate-slide-up">
          <Button variant="ghost" asChild className="mb-4 hover-lift">
            <Link href="/">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Kembali ke Beranda
            </Link>
          </Button>
        </div>

        <AnimatedCard className="glass-effect animate-bounce-in" glowEffect>
          <CardHeader className="text-center">
            <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-6 animate-pulse-glow">
              <span className="text-white font-bold text-xl">NS</span>
            </div>
            <CardTitle className="text-3xl mb-2">
              Masuk ke <GradientText>NetSkills</GradientText>
            </CardTitle>
            <CardDescription className="text-lg">Masukkan email dan password untuk mengakses akun Anda</CardDescription>
          </CardHeader>
          <CardContent>
            {error && (
              <Alert variant="destructive" className="mb-6 animate-slide-up">
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            <div className="mb-6 p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl text-sm border border-blue-200/50 animate-slide-up">
              <div className="flex items-center mb-3">
                <Sparkles className="h-4 w-4 text-blue-600 mr-2" />
                <p className="font-medium text-blue-800">Demo Akun:</p>
              </div>
              <div className="space-y-2">
                <p className="text-blue-700 hover:text-blue-800 transition-colors cursor-pointer">
                  👤 Job Seeker: jobseeker@test.com / password
                </p>
                <p className="text-blue-700 hover:text-blue-800 transition-colors cursor-pointer">
                  🏪 UMKM: umkm@test.com / password
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2 animate-slide-up" style={{ animationDelay: "200ms" }}>
                <Label htmlFor="email" className="text-sm font-medium">
                  Email
                </Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="nama@email.com"
                  required
                  className="h-12 transition-all duration-300 focus:scale-105 focus:shadow-lg"
                />
              </div>

              <div className="space-y-2 animate-slide-up" style={{ animationDelay: "300ms" }}>
                <Label htmlFor="password" className="text-sm font-medium">
                  Password
                </Label>
                <div className="relative">
                  <Input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Masukkan password"
                    required
                    className="h-12 pr-12 transition-all duration-300 focus:scale-105 focus:shadow-lg"
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent hover:scale-110 transition-transform"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </Button>
                </div>
              </div>

              <Button
                type="submit"
                className="w-full h-12 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-lg font-medium hover-lift animate-slide-up"
                disabled={isLoading}
                style={{ animationDelay: "400ms" }}
              >
                {isLoading ? (
                  <div className="flex items-center">
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                    Memproses...
                  </div>
                ) : (
                  <div className="flex items-center">
                    <Zap className="mr-2 h-5 w-5" />
                    Masuk
                  </div>
                )}
              </Button>
            </form>

            <div className="mt-8 text-center animate-slide-up" style={{ animationDelay: "500ms" }}>
              <p className="text-sm text-gray-600">
                Belum punya akun?{" "}
                <Link
                  href="/auth/register"
                  className="text-blue-600 hover:text-purple-600 font-medium hover:underline transition-colors"
                >
                  Daftar sekarang
                </Link>
              </p>
            </div>
          </CardContent>
        </AnimatedCard>
      </div>
    </div>
  )
}
