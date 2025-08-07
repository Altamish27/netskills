"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Store, Package, Award, ExternalLink, Edit, LogOut, Plus, Eye, MapPin, Mail, Phone } from "lucide-react"

interface User {
  id: string
  email: string
  name: string
  role: "job_seeker" | "umkm"
  username: string
}

interface UMKMDashboardProps {
  user: User
}

export default function UMKMDashboard({ user }: UMKMDashboardProps) {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState("overview")

  const handleLogout = () => {
    localStorage.removeItem("user")
    router.push("/")
  }

  // Data dummy untuk profil UMKM
  const businessData = {
    description:
      "Toko Berkah adalah UMKM yang bergerak di bidang makanan dan minuman tradisional Indonesia. Kami menyediakan berbagai produk berkualitas dengan cita rasa autentik dan harga terjangkau.",
    address: "Jl. Raya Bogor No. 123, Jakarta Timur",
    phone: "+62 821-9876-5432",
    category: "Makanan & Minuman",
    products: [
      {
        id: 1,
        name: "Keripik Singkong Original",
        description: "Keripik singkong renyah dengan bumbu rahasia yang gurih dan nikmat",
        price: "Rp 15.000",
        image: "/placeholder.svg?height=200&width=200",
        category: "Snack",
      },
      {
        id: 2,
        name: "Sambal Pecel Homemade",
        description: "Sambal pecel dengan resep turun temurun, pedas dan segar",
        price: "Rp 25.000",
        image: "/placeholder.svg?height=200&width=200",
        category: "Bumbu",
      },
      {
        id: 3,
        name: "Kue Lapis Legit",
        description: "Kue lapis legit premium dengan lapisan yang lembut dan manis",
        price: "Rp 85.000",
        image: "/placeholder.svg?height=200&width=200",
        category: "Kue",
      },
    ],
    certificates: [
      {
        id: 1,
        title: "Nomor Induk Berusaha (NIB)",
        issuer: "OSS Indonesia",
        date: "2023",
        image: "/placeholder.svg?height=150&width=200",
      },
      {
        id: 2,
        title: "Sertifikat Halal MUI",
        issuer: "Majelis Ulama Indonesia",
        date: "2023",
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
            <Badge variant="secondary" className="bg-green-100 text-green-800">
              UMKM
            </Badge>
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
                    <AvatarFallback className="text-lg bg-green-100 text-green-800">
                      {user.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <h2 className="text-xl font-semibold">{user.name}</h2>
                  <p className="text-gray-600">{businessData.category}</p>
                  <div className="flex items-center justify-center text-sm text-gray-500 mt-2">
                    <MapPin className="h-4 w-4 mr-1" />
                    Jakarta Timur
                  </div>
                </div>
                <div className="space-y-2">
                  <Button
                    variant={activeTab === "overview" ? "default" : "ghost"}
                    className="w-full justify-start"
                    onClick={() => setActiveTab("overview")}
                  >
                    <Store className="h-4 w-4 mr-2" />
                    Overview
                  </Button>
                  <Button
                    variant={activeTab === "products" ? "default" : "ghost"}
                    className="w-full justify-start"
                    onClick={() => setActiveTab("products")}
                  >
                    <Package className="h-4 w-4 mr-2" />
                    Produk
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
                    <CardDescription>Kelola profil bisnis Anda dan tampilkan produk terbaik</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-3 gap-4">
                      <div className="text-center p-4 bg-green-50 rounded-lg">
                        <Package className="h-8 w-8 text-green-600 mx-auto mb-2" />
                        <h3 className="font-semibold">Produk</h3>
                        <p className="text-2xl font-bold text-green-600">{businessData.products.length}</p>
                      </div>
                      <div className="text-center p-4 bg-blue-50 rounded-lg">
                        <Award className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                        <h3 className="font-semibold">Sertifikat</h3>
                        <p className="text-2xl font-bold text-blue-600">{businessData.certificates.length}</p>
                      </div>
                      <div className="text-center p-4 bg-purple-50 rounded-lg">
                        <Eye className="h-8 w-8 text-purple-600 mx-auto mb-2" />
                        <h3 className="font-semibold">Profile Views</h3>
                        <p className="text-2xl font-bold text-purple-600">89</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Deskripsi Bisnis</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600">{businessData.description}</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Informasi Kontak</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex items-center">
                        <MapPin className="h-4 w-4 text-gray-500 mr-3" />
                        <span className="text-gray-600">{businessData.address}</span>
                      </div>
                      <div className="flex items-center">
                        <Phone className="h-4 w-4 text-gray-500 mr-3" />
                        <span className="text-gray-600">{businessData.phone}</span>
                      </div>
                      <div className="flex items-center">
                        <Mail className="h-4 w-4 text-gray-500 mr-3" />
                        <span className="text-gray-600">{user.email}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {activeTab === "products" && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold">Produk</h2>
                  <Button>
                    <Plus className="h-4 w-4 mr-2" />
                    Tambah Produk
                  </Button>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {businessData.products.map((product) => (
                    <Card key={product.id}>
                      <div className="aspect-square bg-gray-200 rounded-t-lg"></div>
                      <CardContent className="p-4">
                        <h3 className="font-semibold mb-2">{product.name}</h3>
                        <p className="text-gray-600 text-sm mb-3">{product.description}</p>
                        <div className="flex items-center justify-between mb-3">
                          <Badge variant="outline">{product.category}</Badge>
                          <span className="font-bold text-green-600">{product.price}</span>
                        </div>
                        <Button variant="outline" size="sm" className="w-full bg-transparent">
                          <Edit className="h-4 w-4 mr-2" />
                          Edit Produk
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
                  <h2 className="text-2xl font-bold">Sertifikat Usaha</h2>
                  <Button>
                    <Plus className="h-4 w-4 mr-2" />
                    Tambah Sertifikat
                  </Button>
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                  {businessData.certificates.map((cert) => (
                    <Card key={cert.id}>
                      <div className="aspect-[4/3] bg-gray-200 rounded-t-lg"></div>
                      <CardContent className="p-4">
                        <h3 className="font-semibold mb-1">{cert.title}</h3>
                        <p className="text-gray-600 text-sm mb-1">{cert.issuer}</p>
                        <p className="text-gray-500 text-xs mb-3">{cert.date}</p>
                        <Button variant="outline" size="sm">
                          <ExternalLink className="h-4 w-4 mr-2" />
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
                  <CardTitle>Edit Profil Bisnis</CardTitle>
                  <CardDescription>Perbarui informasi bisnis Anda</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium mb-2">Nama Usaha</label>
                        <input type="text" defaultValue={user.name} className="w-full p-2 border rounded-md" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">Kategori</label>
                        <input
                          type="text"
                          defaultValue={businessData.category}
                          className="w-full p-2 border rounded-md"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Deskripsi Bisnis</label>
                      <textarea
                        rows={4}
                        defaultValue={businessData.description}
                        className="w-full p-2 border rounded-md"
                      />
                    </div>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium mb-2">Alamat</label>
                        <input
                          type="text"
                          defaultValue={businessData.address}
                          className="w-full p-2 border rounded-md"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">Telepon</label>
                        <input type="tel" defaultValue={businessData.phone} className="w-full p-2 border rounded-md" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Email</label>
                      <input type="email" defaultValue={user.email} className="w-full p-2 border rounded-md" />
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
