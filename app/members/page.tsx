"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { AnimatedCard } from "@/components/ui/animated-card"
import { AnimatedCounter } from "@/components/ui/animated-counter"
import { FloatingElements } from "@/components/ui/floating-elements"
import { ParallaxSection } from "@/components/ui/parallax-section"
import { Navbar } from "@/components/navbar"
import {
  Search,
  Users,
  Briefcase,
  MapPin,
  Eye,
  Filter,
  Grid,
  Star,
  Award,
  MessageCircle,
  Heart,
  UserPlus,
} from "lucide-react"

export default function MembersPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedRole, setSelectedRole] = useState("semua")
  const [sortBy, setSortBy] = useState("terbaru")
  const [favorites, setFavorites] = useState<number[]>([])

  // Data dummy member
  const allMembers = [
    {
      id: 1,
      name: "John Doe",
      role: "job_seeker",
      username: "johndoe",
      title: "Full Stack Developer",
      location: "Jakarta, Indonesia",
      avatar: "/placeholder.svg?height=80&width=80",
      skills: ["React", "Node.js", "TypeScript"],
      verified: true,
      rating: 4.9,
      projects: 12,
      experience: "3+ tahun",
      isOnline: true,
    },
    {
      id: 2,
      name: "Toko Berkah",
      role: "umkm",
      username: "tokoberkah",
      title: "Makanan & Minuman",
      location: "Jakarta Timur",
      avatar: "/placeholder.svg?height=80&width=80",
      products: 3,
      verified: true,
      rating: 4.8,
      orders: 284,
      established: "2019",
      isOnline: false,
    },
    {
      id: 3,
      name: "Sarah Wilson",
      role: "job_seeker",
      username: "sarahwilson",
      title: "UI/UX Designer",
      location: "Bandung, Indonesia",
      avatar: "/placeholder.svg?height=80&width=80",
      skills: ["Figma", "Adobe XD", "Prototyping"],
      verified: false,
      rating: 4.7,
      projects: 8,
      experience: "2+ tahun",
      isOnline: true,
    },
    {
      id: 4,
      name: "Batik Nusantara",
      role: "umkm",
      username: "batiknusantara",
      title: "Fashion & Tekstil",
      location: "Yogyakarta",
      avatar: "/placeholder.svg?height=80&width=80",
      products: 15,
      verified: true,
      rating: 4.9,
      orders: 156,
      established: "2015",
      isOnline: true,
    },
    {
      id: 5,
      name: "Ahmad Rahman",
      role: "job_seeker",
      username: "ahmadrahman",
      title: "Data Scientist",
      location: "Surabaya, Indonesia",
      avatar: "/placeholder.svg?height=80&width=80",
      skills: ["Python", "Machine Learning", "SQL"],
      verified: true,
      rating: 4.8,
      projects: 15,
      experience: "4+ tahun",
      isOnline: false,
    },
    {
      id: 6,
      name: "Rajut Cantik",
      role: "umkm",
      username: "rajutcantik",
      title: "Kerajinan Tangan",
      location: "Bandung",
      avatar: "/placeholder.svg?height=80&width=80",
      products: 8,
      verified: false,
      rating: 4.6,
      orders: 89,
      established: "2020",
      isOnline: true,
    },
    {
      id: 7,
      name: "Lisa Chen",
      role: "job_seeker",
      username: "lisachen",
      title: "Digital Marketing Specialist",
      location: "Jakarta, Indonesia",
      avatar: "/placeholder.svg?height=80&width=80",
      skills: ["SEO", "Social Media", "Google Ads"],
      verified: true,
      rating: 4.9,
      projects: 20,
      experience: "5+ tahun",
      isOnline: true,
    },
    {
      id: 8,
      name: "Madu Nusantara",
      role: "umkm",
      username: "madunusantara",
      title: "Produk Kesehatan",
      location: "Kalimantan",
      avatar: "/placeholder.svg?height=80&width=80",
      products: 5,
      verified: true,
      rating: 4.8,
      orders: 234,
      established: "2018",
      isOnline: false,
    },
  ]

  const jobSeekers = allMembers.filter((member) => member.role === "job_seeker")
  const umkmMembers = allMembers.filter((member) => member.role === "umkm")

  // Filter and sort members
  const filteredMembers = allMembers
    .filter((member) => {
      const matchesSearch =
        member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        member.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        member.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (member.role === "job_seeker" &&
          "skills" in member &&
          member.skills.some((skill) => skill.toLowerCase().includes(searchTerm.toLowerCase())))
      const matchesRole = selectedRole === "semua" || member.role === selectedRole
      return matchesSearch && matchesRole
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "nama":
          return a.name.localeCompare(b.name)
        case "rating":
          return b.rating - a.rating
        case "lokasi":
          return a.location.localeCompare(b.location)
        case "verified":
          return (b.verified ? 1 : 0) - (a.verified ? 1 : 0)
        default:
          return 0
      }
    })

  const toggleFavorite = (memberId: number) => {
    setFavorites((prev) => (prev.includes(memberId) ? prev.filter((id) => id !== memberId) : [...prev, memberId]))
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-navy-50 via-white to-navy-100 dark:from-navy-950 dark:via-navy-900 dark:to-navy-800 relative overflow-hidden parallax-container">
      <FloatingElements />
      <Navbar />

      <div className="container mx-auto px-4 py-8 pt-24 relative z-10">
        {/* Page Header */}
        <ParallaxSection speed={0.2}>
          <div className="text-center mb-12 animate-slide-up">
            <div className="flex items-center justify-center mb-4">
              <Users className="h-8 w-8 text-navy-600 dark:text-navy-400 mr-3" />
              <h1 className="text-4xl md:text-5xl font-bold text-navy-900 dark:text-navy-100">
                Member <span className="text-navy-600 dark:text-navy-400">NetSkills</span>
              </h1>
            </div>
            <p className="text-xl text-navy-700 dark:text-navy-300 max-w-3xl mx-auto leading-relaxed">
              Temukan talenta terbaik dan UMKM terpercaya yang bergabung dengan NetSkills
            </p>
            <div className="mt-6 flex items-center justify-center space-x-6 text-sm text-navy-600 dark:text-navy-400">
              <div className="flex items-center">
                <Users className="h-4 w-4 mr-1" />
                <span>{allMembers.length} Total Member</span>
              </div>
              <div className="flex items-center">
                <Star className="h-4 w-4 mr-1 text-yellow-500" />
                <span>4.8 Rating Rata-rata</span>
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                <span>{allMembers.filter((m) => m.isOnline).length} Online</span>
              </div>
            </div>
          </div>
        </ParallaxSection>

        {/* Stats */}
        <div className="grid md:grid-cols-2 gap-8 mb-12 animate-slide-up" style={{ animationDelay: "200ms" }}>
          <AnimatedCard
            className="glass-effect text-center p-8 border-navy-200 dark:border-navy-700"
            hoverScale
            glowEffect
          >
            <div className="w-16 h-16 bg-navy-600 dark:bg-navy-500 rounded-2xl flex items-center justify-center mx-auto mb-4 animate-pulse-glow">
              <Users className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-3xl font-bold text-navy-900 dark:text-navy-100 mb-2">
              <AnimatedCounter end={jobSeekers.length} />
            </h3>
            <p className="text-navy-600 dark:text-navy-400 text-lg">Job Seekers Aktif</p>
            <div className="mt-3 flex items-center justify-center space-x-4 text-sm text-navy-500 dark:text-navy-400">
              <div className="flex items-center">
                <Star className="h-4 w-4 text-yellow-500 mr-1" />
                <span>4.8 Rating</span>
              </div>
              <div className="flex items-center">
                <Award className="h-4 w-4 text-navy-500 dark:text-navy-400 mr-1" />
                <span>{jobSeekers.filter((js) => js.verified).length} Verified</span>
              </div>
            </div>
          </AnimatedCard>

          <AnimatedCard
            className="glass-effect text-center p-8 border-navy-200 dark:border-navy-700"
            hoverScale
            glowEffect
          >
            <div className="w-16 h-16 bg-navy-600 dark:bg-navy-500 rounded-2xl flex items-center justify-center mx-auto mb-4 animate-pulse-glow">
              <Briefcase className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-3xl font-bold text-navy-900 dark:text-navy-100 mb-2">
              <AnimatedCounter end={umkmMembers.length} />
            </h3>
            <p className="text-navy-600 dark:text-navy-400 text-lg">UMKM Terdaftar</p>
            <div className="mt-3 flex items-center justify-center space-x-4 text-sm text-navy-500 dark:text-navy-400">
              <div className="flex items-center">
                <Star className="h-4 w-4 text-yellow-500 mr-1" />
                <span>4.7 Rating</span>
              </div>
              <div className="flex items-center">
                <Award className="h-4 w-4 text-navy-500 dark:text-navy-400 mr-1" />
                <span>{umkmMembers.filter((umkm) => umkm.verified).length} Verified</span>
              </div>
            </div>
          </AnimatedCard>
        </div>

        {/* Search and Filter */}
        <div className="mb-12 animate-slide-up" style={{ animationDelay: "400ms" }}>
          <AnimatedCard className="glass-effect border-navy-200 dark:border-navy-700">
            <CardContent className="p-6">
              <div className="flex flex-col lg:flex-row gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-navy-400 dark:text-navy-500 h-5 w-5" />
                    <Input
                      placeholder="Cari member berdasarkan nama, keahlian, atau lokasi..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-12 h-12 text-lg transition-all duration-300 focus:scale-105 focus:shadow-lg border-navy-200 dark:border-navy-600"
                    />
                  </div>
                </div>
                <div className="flex gap-4">
                  <Select value={selectedRole} onValueChange={setSelectedRole}>
                    <SelectTrigger className="w-[200px] h-12 transition-all duration-300 focus:scale-105 border-navy-200 dark:border-navy-600">
                      <Filter className="h-4 w-4 mr-2" />
                      <SelectValue placeholder="Role" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="semua">Semua Role</SelectItem>
                      <SelectItem value="job_seeker" className="hover:bg-navy-50 dark:hover:bg-navy-800">
                        <div className="flex items-center">
                          <Users className="h-4 w-4 mr-2 text-navy-600 dark:text-navy-400" />
                          Job Seeker
                        </div>
                      </SelectItem>
                      <SelectItem value="umkm" className="hover:bg-navy-50 dark:hover:bg-navy-800">
                        <div className="flex items-center">
                          <Briefcase className="h-4 w-4 mr-2 text-navy-600 dark:text-navy-400" />
                          UMKM
                        </div>
                      </SelectItem>
                    </SelectContent>
                  </Select>
                  <Select value={sortBy} onValueChange={setSortBy}>
                    <SelectTrigger className="w-[200px] h-12 transition-all duration-300 focus:scale-105 border-navy-200 dark:border-navy-600">
                      <Grid className="h-4 w-4 mr-2" />
                      <SelectValue placeholder="Urutkan" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="terbaru">Terbaru</SelectItem>
                      <SelectItem value="nama">Nama A-Z</SelectItem>
                      <SelectItem value="rating">Rating Tertinggi</SelectItem>
                      <SelectItem value="lokasi">Lokasi</SelectItem>
                      <SelectItem value="verified">Terverifikasi</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Filter Results Info */}
              <div className="mt-4 flex items-center justify-between text-sm text-navy-600 dark:text-navy-400">
                <span>
                  Menampilkan {filteredMembers.length} dari {allMembers.length} member
                  {searchTerm && ` untuk "${searchTerm}"`}
                  {selectedRole !== "semua" && ` dengan role ${selectedRole === "job_seeker" ? "Job Seeker" : "UMKM"}`}
                </span>
                {(searchTerm || selectedRole !== "semua") && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      setSearchTerm("")
                      setSelectedRole("semua")
                    }}
                    className="text-navy-600 dark:text-navy-400 hover:text-navy-900 dark:hover:text-navy-100"
                  >
                    Reset Filter
                  </Button>
                )}
              </div>
            </CardContent>
          </AnimatedCard>
        </div>

        {/* Members Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 mb-12">
          {filteredMembers.map((member, index) => (
            <AnimatedCard
              key={member.id}
              className="group overflow-hidden bg-white/80 dark:bg-navy-800/80 backdrop-blur-sm hover-lift animate-slide-up border-navy-200 dark:border-navy-700"
              style={{ animationDelay: `${index * 100}ms` }}
              hoverScale
              glowEffect
            >
              <CardContent className="p-6">
                <div className="text-center mb-6">
                  <div className="relative inline-block">
                    <Avatar className="w-20 h-20 mx-auto mb-4 ring-4 ring-white dark:ring-navy-700 shadow-lg group-hover:scale-110 transition-transform duration-300">
                      <AvatarImage src={member.avatar || "/placeholder.svg"} />
                      <AvatarFallback
                        className={`text-xl font-bold ${
                          member.role === "job_seeker"
                            ? "bg-gradient-to-r from-navy-100 to-navy-200 dark:from-navy-700 dark:to-navy-800 text-navy-800 dark:text-navy-200"
                            : "bg-gradient-to-r from-navy-100 to-navy-200 dark:from-navy-700 dark:to-navy-800 text-navy-800 dark:text-navy-200"
                        }`}
                      >
                        {member.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>

                    {/* Online Status */}
                    {member.isOnline && (
                      <div className="absolute bottom-3 right-3 w-4 h-4 bg-green-500 rounded-full border-2 border-white dark:border-navy-700 animate-pulse"></div>
                    )}

                    {/* Verified Badge */}
                    {member.verified && (
                      <div className="absolute -top-1 -right-1 w-6 h-6 bg-navy-600 dark:bg-navy-500 rounded-full flex items-center justify-center shadow-lg animate-pulse-glow">
                        <span className="text-white text-xs font-bold">✓</span>
                      </div>
                    )}

                    {/* Favorite Button */}
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => toggleFavorite(member.id)}
                      className="absolute -top-1 -left-1 h-6 w-6 p-0 bg-white/90 dark:bg-navy-800/90 backdrop-blur-sm rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:scale-110"
                    >
                      <Heart
                        className={`h-3 w-3 ${
                          favorites.includes(member.id)
                            ? "text-red-500 fill-current"
                            : "text-navy-600 dark:text-navy-400"
                        }`}
                      />
                    </Button>
                  </div>

                  <div className="flex items-center justify-center mb-2">
                    <h3 className="font-bold text-lg group-hover:text-navy-600 dark:group-hover:text-navy-400 transition-colors mr-2 text-navy-900 dark:text-navy-100">
                      {member.name}
                    </h3>
                    <div className="flex items-center space-x-1 text-yellow-500">
                      <Star className="h-4 w-4 fill-current" />
                      <span className="text-sm font-medium text-navy-600 dark:text-navy-400">{member.rating}</span>
                    </div>
                  </div>

                  <p className="text-navy-600 dark:text-navy-400 text-sm mb-3 font-medium">{member.title}</p>

                  <div className="flex items-center justify-center text-xs text-navy-500 dark:text-navy-400 mb-4">
                    <MapPin className="h-3 w-3 mr-1" />
                    {member.location}
                  </div>

                  <Badge
                    variant={member.role === "job_seeker" ? "default" : "secondary"}
                    className={`${
                      member.role === "job_seeker"
                        ? "bg-navy-100 dark:bg-navy-700 text-navy-800 dark:text-navy-200 border-navy-300 dark:border-navy-600"
                        : "bg-navy-100 dark:bg-navy-700 text-navy-800 dark:text-navy-200 border-navy-300 dark:border-navy-600"
                    } hover:scale-105 transition-transform`}
                  >
                    {member.role === "job_seeker" ? (
                      <>
                        <Users className="h-3 w-3 mr-1" /> Job Seeker
                      </>
                    ) : (
                      <>
                        <Briefcase className="h-3 w-3 mr-1" /> UMKM
                      </>
                    )}
                  </Badge>
                </div>

                {member.role === "job_seeker" && "skills" in member && (
                  <div className="mb-6">
                    <div className="flex flex-wrap gap-1 justify-center mb-3">
                      {member.skills.slice(0, 3).map((skill, index) => (
                        <Badge
                          key={index}
                          variant="outline"
                          className="text-xs bg-navy-50 dark:bg-navy-800 border-navy-200 dark:border-navy-600 text-navy-700 dark:text-navy-300 hover:scale-105 transition-transform"
                        >
                          {skill}
                        </Badge>
                      ))}
                    </div>
                    <div className="grid grid-cols-2 gap-3 text-sm text-navy-600 dark:text-navy-400">
                      <div className="text-center">
                        <span className="font-semibold text-navy-600 dark:text-navy-400">{member.projects}</span>
                        <br />
                        <span className="text-xs">Projects</span>
                      </div>
                      <div className="text-center">
                        <span className="font-semibold text-navy-600 dark:text-navy-400">{member.experience}</span>
                        <br />
                        <span className="text-xs">Experience</span>
                      </div>
                    </div>
                  </div>
                )}

                {member.role === "umkm" && "products" in member && (
                  <div className="mb-6">
                    <div className="grid grid-cols-2 gap-3 text-sm text-navy-600 dark:text-navy-400 mb-3">
                      <div className="text-center">
                        <span className="font-semibold text-navy-600 dark:text-navy-400">{member.products}</span>
                        <br />
                        <span className="text-xs">Produk</span>
                      </div>
                      <div className="text-center">
                        <span className="font-semibold text-navy-600 dark:text-navy-400">{member.orders}</span>
                        <br />
                        <span className="text-xs">Orders</span>
                      </div>
                    </div>
                    <div className="text-center text-xs text-navy-500 dark:text-navy-400">
                      Berdiri sejak {member.established}
                    </div>
                  </div>
                )}

                <div className="flex space-x-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1 bg-navy-50 dark:bg-navy-800 border-navy-200 dark:border-navy-600 hover:bg-navy-100 dark:hover:bg-navy-700 hover:border-navy-300 dark:hover:border-navy-500 hover:scale-105 transition-all duration-300 text-navy-700 dark:text-navy-300"
                    asChild
                  >
                    <Link href={`/profile/${member.username}`}>
                      <Eye className="h-4 w-4 mr-2" />
                      Lihat Profil
                    </Link>
                  </Button>
                  <Button
                    size="sm"
                    className="bg-navy-600 hover:bg-navy-700 dark:bg-navy-500 dark:hover:bg-navy-600 text-white hover:scale-105 transition-all duration-300"
                  >
                    {member.role === "job_seeker" ? (
                      <UserPlus className="h-4 w-4" />
                    ) : (
                      <MessageCircle className="h-4 w-4" />
                    )}
                  </Button>
                </div>
              </CardContent>
            </AnimatedCard>
          ))}
        </div>

        {/* Empty State */}
        {filteredMembers.length === 0 && (
          <div className="text-center py-16 animate-slide-up">
            <div className="w-24 h-24 bg-navy-100 dark:bg-navy-800 rounded-full flex items-center justify-center mx-auto mb-6">
              <Users className="h-12 w-12 text-navy-400 dark:text-navy-500" />
            </div>
            <h3 className="text-2xl font-bold text-navy-900 dark:text-navy-100 mb-4">Member Tidak Ditemukan</h3>
            <p className="text-navy-600 dark:text-navy-400 mb-6 max-w-md mx-auto">
              Maaf, tidak ada member yang sesuai dengan pencarian Anda. Coba ubah kata kunci atau filter yang digunakan.
            </p>
            <Button
              onClick={() => {
                setSearchTerm("")
                setSelectedRole("semua")
              }}
              className="bg-navy-600 hover:bg-navy-700 dark:bg-navy-500 dark:hover:bg-navy-600 text-white"
            >
              Reset Pencarian
            </Button>
          </div>
        )}

        {/* Load More */}
        {filteredMembers.length > 0 && (
          <div className="text-center animate-slide-up">
            <Button
              variant="outline"
              size="lg"
              className="px-8 py-4 text-lg hover-lift bg-navy-50 dark:bg-navy-800 border-navy-200 dark:border-navy-600 hover:bg-navy-100 dark:hover:bg-navy-700 text-navy-700 dark:text-navy-300"
            >
              <Users className="mr-2 h-5 w-5" />
              Muat Lebih Banyak Member
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
