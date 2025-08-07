"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Briefcase, FileText, Award, ExternalLink, Edit, LogOut, Plus, Eye, MapPin } from "lucide-react"

interface JobSeekerDashboardProps {
  user: {
    id: string
    email: string
    name: string
    role: "job_seeker" | "umkm"
    username: string
  }
}

export default function JobSeekerDashboard({ user }: JobSeekerDashboardProps) {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState("overview")

  const handleLogout = () => {
    localStorage.removeItem("user")
    router.push("/")
  }

  // Data dummy untuk profil job seeker
  const profileData = {
    bio: "Passionate Full Stack Developer dengan 3+ tahun pengalaman dalam mengembangkan aplikasi web modern menggunakan React, Node.js, dan cloud technologies.",
    location: "Jakarta, Indonesia",
    phone: "+62 812-3456-7890",
    skills: ["React", "Node.js", "TypeScript", "Python", "AWS", "Docker"],
    portfolio: [
      {
        id: 1,
        title: "E-Commerce Platform",
        description: "Platform e-commerce lengkap dengan sistem pembayaran dan manajemen inventory",
        image: "/placeholder.svg?height=200&width=300",
        technologies: ["React", "Node.js", "MongoDB"],
      },
      {
        id: 2,
        title: "Task Management App",
        description: "Aplikasi manajemen tugas dengan fitur kolaborasi tim dan real-time updates",
        image: "/placeholder.svg?height=200&width=300",
        technologies: ["Vue.js", "Express", "Socket.io"],
      },
    ],
    certificates: [
      {
        id: 1,
        title: "AWS Certified Developer",
        issuer: "Amazon Web Services",
        date: "2023",
        image: "/placeholder.svg?height=150&width=200",
      },
      {
        id: 2,
        title: "React Professional Certificate",
        issuer: "Meta",
        date: "2022",
        image: "/placeholder.svg?height=150&width=200",
      },
    ],
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">NS</span>
              </div>
              <span className="text-xl font-bold text-gray-900">NetSkills</span>
            </Link>
            <Badge variant="secondary">Job Seeker</Badge>
          </div>
          <div className="flex items-center space-x-4">
            <Button variant="outline" size="sm" asChild>
              <Link href={`/profile/${user.username}`}>
                <Eye className="h-4 w-4 mr-2" />
                Lihat Profil Publik
              </Link>
            </Button>
            <Button variant="ghost" size="sm" onClick={handleLogout}>
              <LogOut className="h-4 w-4 mr-2" />
              Keluar
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <Card>
              <CardContent className="p-6">
                <div className="text-center mb-6">
                  <Avatar className="w-20 h-20 mx-auto mb-4">
                    <AvatarImage src="/placeholder.svg?height=80&width=80" />
                    <AvatarFallback className="text-lg">
                      {user.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <h2 className="text-xl font-semibold">{user.name}</h2>
                  <p className="text-gray-600">Full Stack Developer</p>
                  <div className="flex items-center justify-center text-sm text-gray-500 mt-2">
                    <MapPin className="h-4 w-4 mr-1" />
                    {profileData.location}
                  </div>
                </div>
                <div className="space-y-2">
                  <Button
                    variant={activeTab === "overview" ? "default" : "ghost"}
                    className="w-full justify-start"
                    onClick={() => setActiveTab("overview")}
                  >
                    <Briefcase className="h-4 w-4 mr-2" />
                    Overview
                  </Button>
                  <Button
                    variant={activeTab === "portfolio" ? "default" : "ghost"}
                    className="w-full justify-start"
                    onClick={() => setActiveTab("portfolio")}
                  >
                    <Briefcase className="h-4 w-4 mr-2" />
                    Portfolio
                  </Button>
                  <Button
                    variant={activeTab === "certificates" ? "default" : "ghost"}
                    className="w-full justify-start"
                    onClick={() => setActiveTab("certificates")}
                  >
                    <Award className="h-4 w-4 mr-2" />
                    Sertifikat
                  </Button>
                  <Button
                    variant={activeTab === "profile" ? "default" : "ghost"}
                    className="w-full justify-start"
                    onClick={() => setActiveTab("profile")}
                  >
                    <Edit className="h-4 w-4 mr-2" />
                    Edit Profil
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {activeTab === "overview" && (
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Selamat Datang, {user.name}!</CardTitle>
                    <CardDescription>Kelola profil profesional Anda dan tampilkan karya terbaik</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-3 gap-4">
                      <div className="text-center p-4 bg-blue-50 rounded-lg">
                        <Briefcase className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                        <h3 className="font-semibold">Portfolio</h3>
                        <p className="text-2xl font-bold text-blue-600">{profileData.portfolio.length}</p>
                      </div>
                      <div className="text-center p-4 bg-green-50 rounded-lg">
                        <Award className="h-8 w-8 text-green-600 mx-auto mb-2" />
                        <h3 className="font-semibold">Sertifikat</h3>
                        <p className="text-2xl font-bold text-green-600">{profileData.certificates.length}</p>
                      </div>
                      <div className="text-center p-4 bg-purple-50 rounded-lg">
                        <Eye className="h-8 w-8 text-purple-600 mx-auto mb-2" />
                        <h3 className="font-semibold">Profile Views</h3>
                        <p className="text-2xl font-bold text-purple-600">127</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Bio</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600">{profileData.bio}</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Skills</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {profileData.skills.map((skill, index) => (
                        <Badge key={index} variant="secondary">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {activeTab === "portfolio" && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold">Portfolio</h2>
                  <Button>
                    <Plus className="h-4 w-4 mr-2" />
                    Tambah Portfolio
                  </Button>
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                  {profileData.portfolio.map((item) => (
                    <Card key={item.id}>
                      <div className="aspect-video bg-gray-200 rounded-t-lg"></div>
                      <CardContent className="p-4">
                        <h3 className="font-semibold mb-2">{item.title}</h3>
                        <p className="text-gray-600 text-sm mb-3">{item.description}</p>
                        <div className="flex flex-wrap gap-1 mb-3">
                          {item.technologies.map((tech, index) => (
                            <Badge key={index} variant="outline" className="text-xs">
                              {tech}
                            </Badge>
                          ))}
                        </div>
                        <Button variant="outline" size="sm">
                          <ExternalLink className="h-4 w-4 mr-2" />
                          Lihat Detail
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "certificates" && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold">Sertifikat</h2>
                  <Button>
                    <Plus className="h-4 w-4 mr-2" />
                    Tambah Sertifikat
                  </Button>
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                  {profileData.certificates.map((cert) => (
                    <Card key={cert.id}>
                      <div className="aspect-[4/3] bg-gray-200 rounded-t-lg"></div>
                      <CardContent className="p-4">
                        <h3 className="font-semibold mb-1">{cert.title}</h3>
                        <p className="text-gray-600 text-sm mb-1">{cert.issuer}</p>
                        <p className="text-gray-500 text-xs mb-3">{cert.date}</p>
                        <Button variant="outline" size="sm">
                          <FileText className="h-4 w-4 mr-2" />
                          Lihat Sertifikat
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "profile" && (
              <Card>
                <CardHeader>
                  <CardTitle>Edit Profil</CardTitle>
                  <CardDescription>Perbarui informasi profil Anda</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium mb-2">Nama Lengkap</label>
                        <input type="text" defaultValue={user.name} className="w-full p-2 border rounded-md" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">Email</label>
                        <input type="email" defaultValue={user.email} className="w-full p-2 border rounded-md" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Bio</label>
                      <textarea rows={4} defaultValue={profileData.bio} className="w-full p-2 border rounded-md" />
                    </div>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium mb-2">Lokasi</label>
                        <input
                          type="text"
                          defaultValue={profileData.location}
                          className="w-full p-2 border rounded-md"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">Telepon</label>
                        <input type="tel" defaultValue={profileData.phone} className="w-full p-2 border rounded-md" />
                      </div>
                    </div>
                    <Button>Simpan Perubahan</Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
