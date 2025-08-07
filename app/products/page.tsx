"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { AnimatedCard } from "@/components/ui/animated-card"
import { FloatingElements } from "@/components/ui/floating-elements"
import { ParallaxSection } from "@/components/ui/parallax-section"
import { Navbar } from "@/components/navbar"
import { Search, Store, Eye, Filter, Grid, Sparkles, Star, Heart, ShoppingCart } from "lucide-react"

export default function ProductsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("Semua")
  const [sortBy, setSortBy] = useState("terbaru")
  const [favorites, setFavorites] = useState<number[]>([])

  // Data dummy produk dari berbagai UMKM
  const allProducts = [
    {
      id: 1,
      name: "Keripik Singkong Original",
      description: "Keripik singkong renyah dengan bumbu rahasia yang gurih dan nikmat",
      price: "Rp 15.000",
      originalPrice: "Rp 20.000",
      image: "/placeholder.svg?height=200&width=200",
      category: "Snack",
      umkm: "Toko Berkah",
      umkmUsername: "tokoberkah",
      location: "Jakarta Timur",
      rating: 4.8,
      sold: 150,
      discount: 25,
      isNew: false,
    },
    {
      id: 2,
      name: "Sambal Pecel Homemade",
      description: "Sambal pecel dengan resep turun temurun, pedas dan segar",
      price: "Rp 25.000",
      image: "/placeholder.svg?height=200&width=200",
      category: "Bumbu",
      umkm: "Toko Berkah",
      umkmUsername: "tokoberkah",
      location: "Jakarta Timur",
      rating: 4.9,
      sold: 89,
      isNew: true,
    },
    {
      id: 3,
      name: "Kue Lapis Legit Premium",
      description: "Kue lapis legit premium dengan lapisan yang lembut dan manis",
      price: "Rp 85.000",
      image: "/placeholder.svg?height=200&width=200",
      category: "Kue",
      umkm: "Toko Berkah",
      umkmUsername: "tokoberkah",
      location: "Jakarta Timur",
      rating: 4.7,
      sold: 45,
      isNew: false,
    },
    {
      id: 4,
      name: "Batik Tulis Jogja",
      description: "Batik tulis asli Yogyakarta dengan motif tradisional yang elegan",
      price: "Rp 350.000",
      originalPrice: "Rp 450.000",
      image: "/placeholder.svg?height=200&width=200",
      category: "Fashion",
      umkm: "Batik Nusantara",
      umkmUsername: "batiknusantara",
      location: "Yogyakarta",
      rating: 4.9,
      sold: 23,
      discount: 22,
      isNew: false,
    },
    {
      id: 5,
      name: "Tas Rajut Handmade",
      description: "Tas rajut buatan tangan dengan desain modern dan kualitas premium",
      price: "Rp 125.000",
      image: "/placeholder.svg?height=200&width=200",
      category: "Fashion",
      umkm: "Rajut Cantik",
      umkmUsername: "rajutcantik",
      location: "Bandung",
      rating: 4.6,
      sold: 67,
      isNew: true,
    },
    {
      id: 6,
      name: "Madu Hutan Asli",
      description: "Madu hutan murni tanpa campuran, kaya akan nutrisi dan antioksidan",
      price: "Rp 75.000",
      image: "/placeholder.svg?height=200&width=200",
      category: "Kesehatan",
      umkm: "Madu Nusantara",
      umkmUsername: "madunusantara",
      location: "Kalimantan",
      rating: 4.8,
      sold: 112,
      isNew: false,
    },
    {
      id: 7,
      name: "Furniture Kayu Jati",
      description: "Meja kayu jati solid dengan finishing natural yang tahan lama",
      price: "Rp 2.500.000",
      image: "/placeholder.svg?height=200&width=200",
      category: "Furniture",
      umkm: "Jati Furniture",
      umkmUsername: "jatifurniture",
      location: "Jepara",
      rating: 4.9,
      sold: 8,
      isNew: false,
    },
    {
      id: 8,
      name: "Kopi Arabica Gayo",
      description: "Kopi arabica premium dari dataran tinggi Gayo dengan cita rasa khas",
      price: "Rp 45.000",
      image: "/placeholder.svg?height=200&width=200",
      category: "Minuman",
      umkm: "Kopi Gayo",
      umkmUsername: "kopigayo",
      location: "Aceh",
      rating: 4.8,
      sold: 234,
      isNew: true,
    },
  ]

  const categories = ["Semua", "Snack", "Bumbu", "Kue", "Fashion", "Kesehatan", "Furniture", "Minuman"]

  // Filter and sort products
  const filteredProducts = allProducts
    .filter((product) => {
      const matchesSearch =
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.umkm.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesCategory = selectedCategory === "Semua" || product.category === selectedCategory
      return matchesSearch && matchesCategory
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "harga-rendah":
          return Number.parseInt(a.price.replace(/\D/g, "")) - Number.parseInt(b.price.replace(/\D/g, ""))
        case "harga-tinggi":
          return Number.parseInt(b.price.replace(/\D/g, "")) - Number.parseInt(a.price.replace(/\D/g, ""))
        case "rating":
          return b.rating - a.rating
        case "terlaris":
          return b.sold - a.sold
        case "nama":
          return a.name.localeCompare(b.name)
        default:
          return 0
      }
    })

  const toggleFavorite = (productId: number) => {
    setFavorites((prev) => (prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]))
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
              <Sparkles className="h-8 w-8 text-navy-600 dark:text-navy-400 mr-3" />
              <h1 className="text-4xl md:text-5xl font-bold text-navy-900 dark:text-navy-100">
                Produk <span className="text-navy-600 dark:text-navy-400">UMKM</span>
              </h1>
            </div>
            <p className="text-xl text-navy-700 dark:text-navy-300 max-w-3xl mx-auto leading-relaxed">
              Temukan berbagai produk berkualitas dari UMKM terpercaya di seluruh Indonesia
            </p>
            <div className="mt-6 flex items-center justify-center space-x-6 text-sm text-navy-600 dark:text-navy-400">
              <div className="flex items-center">
                <Store className="h-4 w-4 mr-1" />
                <span>{allProducts.length} Produk</span>
              </div>
              <div className="flex items-center">
                <Star className="h-4 w-4 mr-1 text-yellow-500" />
                <span>4.8 Rating Rata-rata</span>
              </div>
            </div>
          </div>
        </ParallaxSection>

        {/* Search and Filter */}
        <div className="mb-12 animate-slide-up" style={{ animationDelay: "200ms" }}>
          <AnimatedCard className="glass-effect border-navy-200 dark:border-navy-700">
            <CardContent className="p-6">
              <div className="flex flex-col lg:flex-row gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-navy-400 dark:text-navy-500 h-5 w-5" />
                    <Input
                      placeholder="Cari produk impian Anda..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-12 h-12 text-lg transition-all duration-300 focus:scale-105 focus:shadow-lg border-navy-200 dark:border-navy-600"
                    />
                  </div>
                </div>
                <div className="flex gap-4">
                  <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                    <SelectTrigger className="w-[200px] h-12 transition-all duration-300 focus:scale-105 border-navy-200 dark:border-navy-600">
                      <Filter className="h-4 w-4 mr-2" />
                      <SelectValue placeholder="Kategori" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((category) => (
                        <SelectItem
                          key={category}
                          value={category}
                          className="hover:bg-navy-50 dark:hover:bg-navy-800 transition-colors"
                        >
                          {category}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Select value={sortBy} onValueChange={setSortBy}>
                    <SelectTrigger className="w-[200px] h-12 transition-all duration-300 focus:scale-105 border-navy-200 dark:border-navy-600">
                      <Grid className="h-4 w-4 mr-2" />
                      <SelectValue placeholder="Urutkan" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="terbaru">Terbaru</SelectItem>
                      <SelectItem value="harga-rendah">Harga Terendah</SelectItem>
                      <SelectItem value="harga-tinggi">Harga Tertinggi</SelectItem>
                      <SelectItem value="rating">Rating Tertinggi</SelectItem>
                      <SelectItem value="terlaris">Terlaris</SelectItem>
                      <SelectItem value="nama">Nama A-Z</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Filter Results Info */}
              <div className="mt-4 flex items-center justify-between text-sm text-navy-600 dark:text-navy-400">
                <span>
                  Menampilkan {filteredProducts.length} dari {allProducts.length} produk
                  {searchTerm && ` untuk "${searchTerm}"`}
                  {selectedCategory !== "Semua" && ` dalam kategori ${selectedCategory}`}
                </span>
                {(searchTerm || selectedCategory !== "Semua") && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      setSearchTerm("")
                      setSelectedCategory("Semua")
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

        {/* Products Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 mb-12">
          {filteredProducts.map((product, index) => (
            <AnimatedCard
              key={product.id}
              className="group overflow-hidden bg-white/80 dark:bg-navy-800/80 backdrop-blur-sm hover-lift animate-slide-up border-navy-200 dark:border-navy-700"
              style={{ animationDelay: `${index * 100}ms` }}
              hoverScale
              glowEffect
            >
              <div className="aspect-square bg-gradient-to-br from-navy-100 to-navy-200 dark:from-navy-700 dark:to-navy-800 rounded-t-lg overflow-hidden relative group-hover:scale-110 transition-transform duration-500">
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="w-full h-full flex items-center justify-center">
                  <span className="text-navy-400 dark:text-navy-500 text-sm group-hover:text-white transition-colors">
                    Foto Produk
                  </span>
                </div>

                {/* Badges */}
                <div className="absolute top-3 left-3 flex flex-col space-y-2">
                  {product.isNew && <Badge className="bg-green-500 text-white text-xs px-2 py-1">NEW</Badge>}
                  {product.discount && (
                    <Badge className="bg-red-500 text-white text-xs px-2 py-1">-{product.discount}%</Badge>
                  )}
                </div>

                {/* Rating & Favorite */}
                <div className="absolute top-3 right-3 flex flex-col space-y-2">
                  <div className="bg-white/90 dark:bg-navy-800/90 backdrop-blur-sm rounded-full px-2 py-1 flex items-center space-x-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <Star className="h-3 w-3 text-yellow-500 fill-current" />
                    <span className="text-xs font-medium text-navy-900 dark:text-navy-100">{product.rating}</span>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => toggleFavorite(product.id)}
                    className="h-8 w-8 p-0 bg-white/90 dark:bg-navy-800/90 backdrop-blur-sm rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:scale-110"
                  >
                    <Heart
                      className={`h-4 w-4 ${
                        favorites.includes(product.id)
                          ? "text-red-500 fill-current"
                          : "text-navy-600 dark:text-navy-400"
                      }`}
                    />
                  </Button>
                </div>

                {/* Sold Badge */}
                <div className="absolute bottom-3 left-3 bg-navy-600/90 dark:bg-navy-500/90 backdrop-blur-sm rounded-full px-2 py-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="text-white text-xs font-medium">{product.sold} terjual</span>
                </div>
              </div>

              <CardContent className="p-6">
                <div className="mb-3">
                  <Badge
                    variant="outline"
                    className="text-xs bg-navy-50 dark:bg-navy-800 border-navy-200 dark:border-navy-600 text-navy-700 dark:text-navy-300 hover:scale-105 transition-transform"
                  >
                    {product.category}
                  </Badge>
                </div>

                <h3 className="font-bold text-lg mb-3 group-hover:text-navy-600 dark:group-hover:text-navy-400 transition-colors line-clamp-2 text-navy-900 dark:text-navy-100">
                  {product.name}
                </h3>

                <p className="text-navy-600 dark:text-navy-400 text-sm mb-4 line-clamp-2 leading-relaxed">
                  {product.description}
                </p>

                <div className="flex items-center justify-between mb-4">
                  <div className="flex flex-col">
                    <span className="font-bold text-navy-600 dark:text-navy-400 text-xl">{product.price}</span>
                    {product.originalPrice && (
                      <span className="text-sm text-navy-400 dark:text-navy-500 line-through">
                        {product.originalPrice}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center space-x-1 text-yellow-500">
                    <Star className="h-4 w-4 fill-current" />
                    <span className="text-sm font-medium text-navy-600 dark:text-navy-400">{product.rating}</span>
                  </div>
                </div>

                <div className="border-t border-navy-200 dark:border-navy-700 pt-4">
                  <div className="flex items-center justify-between text-sm mb-3">
                    <div className="flex items-center text-navy-600 dark:text-navy-400 group-hover:text-navy-800 dark:group-hover:text-navy-200 transition-colors">
                      <Store className="h-4 w-4 mr-2" />
                      <span className="truncate font-medium">{product.umkm}</span>
                    </div>
                    <span className="text-navy-500 dark:text-navy-500 text-xs bg-navy-100 dark:bg-navy-700 px-2 py-1 rounded-full">
                      {product.location}
                    </span>
                  </div>

                  <div className="flex space-x-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1 bg-navy-50 dark:bg-navy-800 border-navy-200 dark:border-navy-600 hover:bg-navy-100 dark:hover:bg-navy-700 hover:border-navy-300 dark:hover:border-navy-500 hover:scale-105 transition-all duration-300 text-navy-700 dark:text-navy-300"
                      asChild
                    >
                      <Link href={`/profile/${product.umkmUsername}`}>
                        <Eye className="h-4 w-4 mr-2" />
                        Lihat UMKM
                      </Link>
                    </Button>
                    <Button
                      size="sm"
                      className="bg-navy-600 hover:bg-navy-700 dark:bg-navy-500 dark:hover:bg-navy-600 text-white hover:scale-105 transition-all duration-300"
                    >
                      <ShoppingCart className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </AnimatedCard>
          ))}
        </div>

        {/* Empty State */}
        {filteredProducts.length === 0 && (
          <div className="text-center py-16 animate-slide-up">
            <div className="w-24 h-24 bg-navy-100 dark:bg-navy-800 rounded-full flex items-center justify-center mx-auto mb-6">
              <Search className="h-12 w-12 text-navy-400 dark:text-navy-500" />
            </div>
            <h3 className="text-2xl font-bold text-navy-900 dark:text-navy-100 mb-4">Produk Tidak Ditemukan</h3>
            <p className="text-navy-600 dark:text-navy-400 mb-6 max-w-md mx-auto">
              Maaf, tidak ada produk yang sesuai dengan pencarian Anda. Coba ubah kata kunci atau filter yang digunakan.
            </p>
            <Button
              onClick={() => {
                setSearchTerm("")
                setSelectedCategory("Semua")
              }}
              className="bg-navy-600 hover:bg-navy-700 dark:bg-navy-500 dark:hover:bg-navy-600 text-white"
            >
              Reset Pencarian
            </Button>
          </div>
        )}

        {/* Load More */}
        {filteredProducts.length > 0 && (
          <div className="text-center animate-slide-up">
            <Button
              variant="outline"
              size="lg"
              className="px-8 py-4 text-lg hover-lift bg-navy-50 dark:bg-navy-800 border-navy-200 dark:border-navy-600 hover:bg-navy-100 dark:hover:bg-navy-700 text-navy-700 dark:text-navy-300"
            >
              <Grid className="mr-2 h-5 w-5" />
              Muat Lebih Banyak Produk
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
