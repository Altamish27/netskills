"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { AnimatedCard } from "@/components/ui/animated-card"
import { GradientText } from "@/components/ui/gradient-text"
import { FloatingElements } from "@/components/ui/floating-elements"
import { Eye, EyeOff, ArrowLeft, Users, Briefcase, Sparkles, Zap } from "lucide-react"

export default function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const [selectedRole, setSelectedRole] = useState("")
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")

    const formData = new FormData(e.currentTarget)
    const name = formData.get("name") as string
    const email = formData.get("email") as string
    const password = formData.get("password") as string
    const role = selectedRole

    if (!role) {
      setError("Silakan pilih role terlebih dahulu")
      setIsLoading(false)
      return
    }

    // Simulasi registrasi
    setTimeout(() => {
      const username = email.split("@")[0]
      const user = {
        id: Date.now().toString(),
        email,
        name,
        role,
        username,
      }

      localStorage.setItem("user", JSON.stringify(user))
      router.push("/dashboard")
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
              Daftar ke <GradientText>NetSkills</GradientText>
            </CardTitle>
            <CardDescription className="text-lg">Buat akun baru untuk mulai membangun profil Anda</CardDescription>
          </CardHeader>
          <CardContent>
            {error && (
              <Alert variant="destructive" className="mb-6 animate-slide-up">
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2 animate-slide-up" style={{ animationDelay: "100ms" }}>
                <Label htmlFor="name" className="text-sm font-medium">
                  Nama Lengkap
                </Label>
                <Input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Masukkan nama lengkap"
                  required
                  className="h-12 transition-all duration-300 focus:scale-105 focus:shadow-lg"
                />
              </div>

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
                    placeholder="Minimal 6 karakter"
                    required
                    minLength={6}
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

              <div className="space-y-2 animate-slide-up" style={{ animationDelay: "400ms" }}>
                <Label htmlFor="role" className="text-sm font-medium">
                  Pilih Role
                </Label>
                <Select value={selectedRole} onValueChange={setSelectedRole}>
                  <SelectTrigger className="h-12 transition-all duration-300 focus:scale-105 focus:shadow-lg">
                    <SelectValue placeholder="Pilih role Anda" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="job_seeker" className="hover:bg-blue-50 transition-colors">
                      <div className="flex items-center py-2">
                        <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg flex items-center justify-center mr-3">
                          <Users className="h-4 w-4 text-white" />
                        </div>
                        <div>
                          <div className="font-medium">Job Seeker</div>
                          <div className="text-xs text-gray-500">Showcase your skills & portfolio</div>
                        </div>
                      </div>
                    </SelectItem>
                    <SelectItem value="umkm" className="hover:bg-green-50 transition-colors">
                      <div className="flex items-center py-2">
                        <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-green-600 rounded-lg flex items-center justify-center mr-3">
                          <Briefcase className="h-4 w-4 text-white" />
                        </div>
                        <div>
                          <div className="font-medium">UMKM</div>
                          <div className="text-xs text-gray-500">Promote your business & products</div>
                        </div>
                      </div>
                    </SelectItem>
                  </SelectContent>
                </Select>
                {selectedRole && (
                  <div className="mt-3 p-3 rounded-lg bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200/50 animate-slide-up">
                    <div className="flex items-center mb-2">
                      <Sparkles className="h-4 w-4 text-blue-600 mr-2" />
                      <span className="text-sm font-medium text-blue-800">
                        {selectedRole === "job_seeker" ? "Job Seeker Benefits:" : "UMKM Benefits:"}
                      </span>
                    </div>
                    <p className="text-sm text-blue-700">
                      {selectedRole === "job_seeker"
                        ? "Sebagai Job Seeker, Anda dapat membuat profil profesional dan menampilkan portofolio untuk menarik perhatian employer."
                        : "Sebagai UMKM, Anda dapat membuat profil bisnis dan menampilkan produk-produk Anda untuk menjangkau lebih banyak customer."}
                    </p>
                  </div>
                )}
              </div>

              <Button
                type="submit"
                className="w-full h-12 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-lg font-medium hover-lift animate-slide-up"
                disabled={isLoading}
                style={{ animationDelay: "500ms" }}
              >
                {isLoading ? (
                  <div className="flex items-center">
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                    Memproses...
                  </div>
                ) : (
                  <div className="flex items-center">
                    <Zap className="mr-2 h-5 w-5" />
                    Daftar Sekarang
                  </div>
                )}
              </Button>
            </form>

            <div className="mt-8 text-center animate-slide-up" style={{ animationDelay: "600ms" }}>
              <p className="text-sm text-gray-600">
                Sudah punya akun?{" "}
                <Link
                  href="/auth/login"
                  className="text-blue-600 hover:text-purple-600 font-medium hover:underline transition-colors"
                >
                  Masuk di sini
                </Link>
              </p>
            </div>
          </CardContent>
        </AnimatedCard>
      </div>
    </div>
  )
}
