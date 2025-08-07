"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import JobSeekerDashboard from "@/components/dashboard/job-seeker-dashboard"
import UMKMDashboard from "@/components/dashboard/umkm-dashboard"

interface User {
  id: string
  email: string
  name: string
  role: "job_seeker" | "umkm"
  username: string
}

export default function DashboardPage() {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    const userData = localStorage.getItem("user")
    if (!userData) {
      router.push("/auth/login")
      return
    }

    try {
      const parsedUser = JSON.parse(userData)
      setUser(parsedUser)
    } catch (error) {
      console.error("Error parsing user data:", error)
      router.push("/auth/login")
    } finally {
      setIsLoading(false)
    }
  }, [router])

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Memuat dashboard...</p>
        </div>
      </div>
    )
  }

  if (!user) {
    return null
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {user.role === "job_seeker" ? <JobSeekerDashboard user={user} /> : <UMKMDashboard user={user} />}
    </div>
  )
}
