import Link from "next/link"
import { notFound } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { ArrowLeft, MapPin, Mail, Phone, ExternalLink, Award, Briefcase, Package, Users, Store } from "lucide-react"

interface ProfilePageProps {
  params: {
    username: string
  }
}

export default function ProfilePage({ params }: ProfilePageProps) {
  const { username } = params

  // Data dummy untuk profil
  const profiles = {
    johndoe: {
      type: "job_seeker",
      name: "John Doe",
      title: "Full Stack Developer",
      bio: "Passionate Full Stack Developer dengan 3+ tahun pengalaman dalam mengembangkan aplikasi web modern menggunakan React, Node.js, dan cloud technologies. Saya senang belajar teknologi baru dan berkontribusi dalam proyek-proyek yang menantang.",
      location: "Jakarta, Indonesia",
      email: "john.doe@email.com",
      phone: "+62 812-3456-7890",
      avatar: "/placeholder.svg?height=120&width=120",
      skills: ["React", "Node.js", "TypeScript", "Python", "AWS", "Docker", "MongoDB", "PostgreSQL"],
      portfolio: [
        {
          id: 1,
          title: "E-Commerce Platform",
          description:
            "Platform e-commerce lengkap dengan sistem pembayaran, manajemen inventory, dan dashboard admin yang komprehensif.",
          image: "/placeholder.svg?height=200&width=300",
          technologies: ["React", "Node.js", "MongoDB", "Stripe"],
          link: "https://github.com/johndoe/ecommerce",
        },
        {
          id: 2,
          title: "Task Management App",
          description:
            "Aplikasi manajemen tugas dengan fitur kolaborasi tim, real-time updates, dan integrasi dengan berbagai tools produktivitas.",
          image: "/placeholder.svg?height=200&width=300",
          technologies: ["Vue.js", "Express", "Socket.io", "Redis"],
          link: "https://github.com/johndoe/taskmanager",
        },
        {
          id: 3,
          title: "Weather Dashboard",
          description:
            "Dashboard cuaca interaktif dengan visualisasi data yang menarik dan prediksi cuaca akurat menggunakan API eksternal.",
          image: "/placeholder.svg?height=200&width=300",
          technologies: ["React", "D3.js", "OpenWeather API"],
          link: "https://github.com/johndoe/weather-dashboard",
        },
      ],
      certificates: [
        {
          id: 1,
          title: "AWS Certified Developer - Associate",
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
    },
    tokoberkah: {
      type: "umkm",
      name: "Toko Berkah",
      title: "Makanan & Minuman Tradisional",
      description:
        "Toko Berkah adalah UMKM yang bergerak di bidang makanan dan minuman tradisional Indonesia. Kami menyediakan berbagai produk berkualitas dengan cita rasa autentik dan harga terjangkau. Dengan pengalaman lebih dari 10 tahun, kami berkomitmen untuk melestarikan cita rasa tradisional Indonesia.",
      address: "Jl. Raya Bogor No. 123, Jakarta Timur, DKI Jakarta 13750",
      email: "info@tokoberkah.com",
      phone: "+62 821-9876-5432",
      avatar: "/placeholder.svg?height=120&width=120",
      category: "Makanan & Minuman",
      established: "2014",
      products: [
        {
          id: 1,
          name: "Keripik Singkong Original",
          description:
            "Keripik singkong renyah dengan bumbu rahasia yang gurih dan nikmat. Dibuat dari singkong pilihan yang diolah dengan higienis.",
          price: "Rp 15.000",
          image: "/placeholder.svg?height=200&width=200",
          category: "Snack",
        },
        {
          id: 2,
          name: "Sambal Pecel Homemade",
          description:
            "Sambal pecel dengan resep turun temurun, pedas dan segar. Terbuat dari kacang tanah pilihan dan rempah-rempah berkualitas.",
          price: "Rp 25.000",
          image: "/placeholder.svg?height=200&width=200",
          category: "Bumbu",
        },
        {
          id: 3,
          name: "Kue Lapis Legit Premium",
          description:
            "Kue lapis legit premium dengan lapisan yang lembut dan manis. Dibuat dengan resep tradisional dan bahan-bahan berkualitas tinggi.",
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
    },
  }

  const profile = profiles[username as keyof typeof profiles]

  if (!profile) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button variant="ghost" asChild>
              <Link href="/members">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Kembali ke Member
              </Link>
            </Button>
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">NS</span>
              </div>
              <span className="text-xl font-bold text-gray-900">NetSkills</span>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <Button variant="outline" asChild>
              <Link href="/auth/login">Masuk</Link>
            </Button>
            <Button asChild>
              <Link href="/auth/register">Daftar</Link>
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {profile.type === "job_seeker" ? (
          // Job Seeker Profile
          <div className="max-w-4xl mx-auto">
            {/* Profile Header */}
            <Card className="mb-8">
              <CardContent className="p-8">
                <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
                  <Avatar className="w-32 h-32">
                    <AvatarImage src={profile.avatar || "/placeholder.svg"} />
                    <AvatarFallback className="text-2xl bg-blue-100 text-blue-800">
                      {profile.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 text-center md:text-left">
                    <div className="flex items-center justify-center md:justify-start mb-2">
                      <h1 className="text-3xl font-bold text-gray-900">{profile.name}</h1>
                      <Badge className="ml-3 bg-blue-100 text-blue-800">
                        <Users className="h-3 w-3 mr-1" />
                        Job Seeker
                      </Badge>
                    </div>
                    <p className="text-xl text-gray-600 mb-4">{profile.title}</p>
                    <div className="flex flex-col md:flex-row gap-4 text-gray-600">
                      <div className="flex items-center justify-center md:justify-start">
                        <MapPin className="h-4 w-4 mr-2" />
                        {profile.location}
                      </div>
                      <div className="flex items-center justify-center md:justify-start">
                        <Mail className="h-4 w-4 mr-2" />
                        {profile.email}
                      </div>
                      <div className="flex items-center justify-center md:justify-start">
                        <Phone className="h-4 w-4 mr-2" />
                        {profile.phone}
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Bio */}
            <Card className="mb-8">
              <CardHeader>
                <CardTitle>Tentang Saya</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 leading-relaxed">{profile.bio}</p>
              </CardContent>
            </Card>

            {/* Skills */}
            <Card className="mb-8">
              <CardHeader>
                <CardTitle>Keahlian</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {profile.skills.map((skill, index) => (
                    <Badge key={index} variant="secondary" className="text-sm py-1 px-3">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Portfolio */}
            <Card className="mb-8">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Briefcase className="h-5 w-5 mr-2" />
                  Portfolio
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6">
                  {profile.portfolio.map((item) => (
                    <Card key={item.id} className="border">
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
                        <Button variant="outline" size="sm" asChild>
                          <Link href={item.link} target="_blank">
                            <ExternalLink className="h-4 w-4 mr-2" />
                            Lihat Project
                          </Link>
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Certificates */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Award className="h-5 w-5 mr-2" />
                  Sertifikat
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6">
                  {profile.certificates.map((cert) => (
                    <Card key={cert.id} className="border">
                      <div className="aspect-[4/3] bg-gray-200 rounded-t-lg"></div>
                      <CardContent className="p-4">
                        <h3 className="font-semibold mb-1">{cert.title}</h3>
                        <p className="text-gray-600 text-sm mb-1">{cert.issuer}</p>
                        <p className="text-gray-500 text-xs">{cert.date}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        ) : (
          // UMKM Profile
          <div className="max-w-4xl mx-auto">
            {/* Business Header */}
            <Card className="mb-8">
              <CardContent className="p-8">
                <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
                  <Avatar className="w-32 h-32">
                    <AvatarImage src={profile.avatar || "/placeholder.svg"} />
                    <AvatarFallback className="text-2xl bg-green-100 text-green-800">
                      {profile.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 text-center md:text-left">
                    <div className="flex items-center justify-center md:justify-start mb-2">
                      <h1 className="text-3xl font-bold text-gray-900">{profile.name}</h1>
                      <Badge className="ml-3 bg-green-100 text-green-800">
                        <Store className="h-3 w-3 mr-1" />
                        UMKM
                      </Badge>
                    </div>
                    <p className="text-xl text-gray-600 mb-2">{profile.title}</p>
                    <p className="text-sm text-gray-500 mb-4">Berdiri sejak {profile.established}</p>
                    <div className="flex flex-col gap-2 text-gray-600">
                      <div className="flex items-center justify-center md:justify-start">
                        <MapPin className="h-4 w-4 mr-2" />
                        {profile.address}
                      </div>
                      <div className="flex items-center justify-center md:justify-start">
                        <Mail className="h-4 w-4 mr-2" />
                        {profile.email}
                      </div>
                      <div className="flex items-center justify-center md:justify-start">
                        <Phone className="h-4 w-4 mr-2" />
                        {profile.phone}
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Business Description */}
            <Card className="mb-8">
              <CardHeader>
                <CardTitle>Tentang Bisnis</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 leading-relaxed">{profile.description}</p>
              </CardContent>
            </Card>

            {/* Products */}
            <Card className="mb-8">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Package className="h-5 w-5 mr-2" />
                  Produk Kami
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {profile.products.map((product) => (
                    <Card key={product.id} className="border">
                      <div className="aspect-square bg-gray-200 rounded-t-lg"></div>
                      <CardContent className="p-4">
                        <div className="mb-2">
                          <Badge variant="outline" className="text-xs">
                            {product.category}
                          </Badge>
                        </div>
                        <h3 className="font-semibold mb-2">{product.name}</h3>
                        <p className="text-gray-600 text-sm mb-3">{product.description}</p>
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-green-600 text-lg">{product.price}</span>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Certificates */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Award className="h-5 w-5 mr-2" />
                  Sertifikat Usaha
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6">
                  {profile.certificates.map((cert) => (
                    <Card key={cert.id} className="border">
                      <div className="aspect-[4/3] bg-gray-200 rounded-t-lg"></div>
                      <CardContent className="p-4">
                        <h3 className="font-semibold mb-1">{cert.title}</h3>
                        <p className="text-gray-600 text-sm mb-1">{cert.issuer}</p>
                        <p className="text-gray-500 text-xs">{cert.date}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}
