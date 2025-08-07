import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { AnimatedCard } from "@/components/ui/animated-card"
import { AnimatedCounter } from "@/components/ui/animated-counter"
import { FloatingElements } from "@/components/ui/floating-elements"
import { ParallaxSection } from "@/components/ui/parallax-section"
import { WhatsAppButton } from "@/components/ui/whatsapp-button"
import { Navbar } from "@/components/navbar"
import {
  Users,
  Briefcase,
  Star,
  ArrowRight,
  CheckCircle,
  Sparkles,
  Zap,
  Target,
  MessageCircle,
  Globe,
  Shield,
} from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-navy-50 via-white to-navy-100 dark:from-navy-950 dark:via-navy-900 dark:to-navy-800 relative overflow-hidden parallax-container">
      <FloatingElements />
      <Navbar />

      {/* Hero Section with Parallax */}
      <section className="pt-24 pb-20 px-4 relative">
        <ParallaxSection speed={0.3} className="absolute inset-0 z-0">
          <div className="absolute top-20 left-10 w-32 h-32 bg-navy-200/20 dark:bg-navy-600/20 rounded-full animate-parallax-float"></div>
          <div
            className="absolute top-40 right-20 w-24 h-24 bg-navy-300/20 dark:bg-navy-500/20 rounded-full animate-parallax-float"
            style={{ animationDelay: "2s" }}
          ></div>
          <div
            className="absolute bottom-40 left-1/4 w-20 h-20 bg-navy-400/20 dark:bg-navy-400/20 rounded-full animate-parallax-float"
            style={{ animationDelay: "4s" }}
          ></div>
        </ParallaxSection>

        <div className="container mx-auto text-center relative z-10">
          <div className="animate-bounce-in">
            <Badge
              variant="secondary"
              className="mb-6 px-6 py-3 text-sm glass-effect border-navy-200 dark:border-navy-700"
            >
              <Sparkles className="h-4 w-4 mr-2" />
              Platform Profiling & Pemasaran Terpadu
            </Badge>
          </div>

          <h1 className="text-4xl md:text-7xl font-bold text-navy-900 dark:text-navy-100 mb-8 animate-slide-up">
            Jembatan Antara
            <br />
            <span className="text-navy-600 dark:text-navy-400">Talenta</span> dan{" "}
            <span className="text-navy-600 dark:text-navy-400">UMKM</span>
          </h1>

          <p
            className="text-xl md:text-2xl text-navy-700 dark:text-navy-300 mb-12 max-w-4xl mx-auto leading-relaxed animate-slide-up"
            style={{ animationDelay: "200ms" }}
          >
            NetSkills adalah platform yang menghubungkan Job Seeker dengan portofolio terbaik mereka dan UMKM dengan
            produk unggulan, menciptakan ekosistem digital yang saling menguntungkan.
          </p>

          <div
            className="flex flex-col sm:flex-row gap-6 justify-center animate-slide-up"
            style={{ animationDelay: "400ms" }}
          >
            <Button
              size="lg"
              asChild
              className="bg-navy-600 hover:bg-navy-700 dark:bg-navy-500 dark:hover:bg-navy-600 text-white text-lg px-8 py-4 hover-lift"
            >
              <Link href="/auth/register">
                <Zap className="mr-2 h-5 w-5" />
                Mulai Sekarang
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              asChild
              className="text-lg px-8 py-4 hover-lift glass-effect bg-transparent border-navy-300 dark:border-navy-600 text-navy-700 dark:text-navy-300"
            >
              <Link href="/members">
                <Target className="mr-2 h-5 w-5" />
                Jelajahi Member
              </Link>
            </Button>
          </div>

          {/* WhatsApp Community CTA */}
          <div className="mt-12 animate-slide-up" style={{ animationDelay: "600ms" }}>
            <div className="inline-flex items-center space-x-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-2xl p-4">
              <div className="flex items-center space-x-2 text-green-700 dark:text-green-300">
                <MessageCircle className="h-5 w-5" />
                <span className="font-medium">Bergabung dengan 1000+ member di komunitas WhatsApp kami!</span>
              </div>
              <WhatsAppButton className="bg-green-500 hover:bg-green-600 text-white" />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <ParallaxSection speed={0.2}>
        <section className="py-16 px-4 bg-white/50 dark:bg-navy-900/50 backdrop-blur-sm">
          <div className="container mx-auto">
            <div className="grid md:grid-cols-4 gap-8">
              {[
                { icon: Users, label: "Job Seekers", count: 1000, color: "navy" },
                { icon: Briefcase, label: "UMKM", count: 500, color: "navy" },
                { icon: Star, label: "Produk", count: 2000, color: "navy" },
                { icon: CheckCircle, label: "Kepuasan", count: 95, suffix: "%", color: "navy" },
              ].map((stat, index) => (
                <AnimatedCard
                  key={stat.label}
                  className="text-center p-8 glass-effect border-navy-200 dark:border-navy-700"
                  hoverScale
                  glowEffect
                >
                  <stat.icon
                    className={`h-12 w-12 text-navy-600 dark:text-navy-400 mx-auto mb-4 animate-bounce-in`}
                    style={{ animationDelay: `${index * 200}ms` }}
                  />
                  <h4 className="text-3xl font-bold text-navy-900 dark:text-navy-100 mb-2">
                    <AnimatedCounter end={stat.count} suffix={stat.suffix} />
                  </h4>
                  <p className="text-navy-600 dark:text-navy-400">{stat.label}</p>
                </AnimatedCard>
              ))}
            </div>
          </div>
        </section>
      </ParallaxSection>

      {/* Features Section */}
      <section
        id="fitur"
        className="py-20 px-4 bg-gradient-to-r from-navy-50 to-navy-100 dark:from-navy-900 dark:to-navy-800"
      >
        <div className="container mx-auto">
          <div className="text-center mb-16 animate-slide-up">
            <h2 className="text-4xl md:text-5xl font-bold text-navy-900 dark:text-navy-100 mb-6">
              Fitur Unggulan <span className="text-navy-600 dark:text-navy-400">NetSkills</span>
            </h2>
            <p className="text-xl text-navy-700 dark:text-navy-300 max-w-3xl mx-auto">
              Platform lengkap untuk membangun profil profesional dan memasarkan produk UMKM
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
            <div className="animate-slide-in-left">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-navy-600 dark:bg-navy-500 rounded-xl flex items-center justify-center mr-4">
                  <Users className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-3xl font-bold text-navy-900 dark:text-navy-100">Untuk Job Seeker</h3>
              </div>
              <ul className="space-y-4">
                {[
                  "Buat profil profesional dengan portofolio lengkap",
                  "Upload sertifikat dan dokumen pendukung",
                  "Dapatkan URL profil publik yang unik",
                  "Showcase skill dan pengalaman",
                ].map((feature, index) => (
                  <li key={index} className="flex items-start group">
                    <CheckCircle className="h-6 w-6 text-green-500 mr-3 mt-0.5 flex-shrink-0 group-hover:scale-110 transition-transform" />
                    <span className="text-navy-700 dark:text-navy-300 group-hover:text-navy-900 dark:group-hover:text-navy-100 transition-colors">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <AnimatedCard className="p-8 bg-gradient-to-br from-navy-50 to-navy-100 dark:from-navy-800 dark:to-navy-900 animate-slide-in-right border-navy-200 dark:border-navy-700">
              <div className="bg-white dark:bg-navy-800 rounded-2xl p-6 mb-6 shadow-lg">
                <div className="w-16 h-16 bg-navy-600 dark:bg-navy-500 rounded-full mx-auto mb-4 animate-pulse-glow"></div>
                <h4 className="font-semibold text-center text-lg text-navy-900 dark:text-navy-100">John Doe</h4>
                <p className="text-sm text-navy-600 dark:text-navy-400 text-center">Full Stack Developer</p>
              </div>
              <div className="space-y-3">
                <div className="h-3 bg-navy-200 dark:bg-navy-600 rounded-full animate-pulse"></div>
                <div
                  className="h-3 bg-navy-200 dark:bg-navy-600 rounded-full w-3/4 animate-pulse"
                  style={{ animationDelay: "200ms" }}
                ></div>
                <div
                  className="h-3 bg-navy-200 dark:bg-navy-600 rounded-full w-1/2 animate-pulse"
                  style={{ animationDelay: "400ms" }}
                ></div>
              </div>
            </AnimatedCard>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <AnimatedCard className="p-8 bg-gradient-to-br from-navy-50 to-navy-100 dark:from-navy-800 dark:to-navy-900 order-2 lg:order-1 animate-slide-in-left border-navy-200 dark:border-navy-700">
              <div className="bg-white dark:bg-navy-800 rounded-2xl p-6 mb-6 shadow-lg">
                <div className="w-16 h-16 bg-navy-600 dark:bg-navy-500 rounded-full mx-auto mb-4 animate-pulse-glow"></div>
                <h4 className="font-semibold text-center text-lg text-navy-900 dark:text-navy-100">Toko Berkah</h4>
                <p className="text-sm text-navy-600 dark:text-navy-400 text-center">Makanan & Minuman</p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {[1, 2, 3, 4].map((item, index) => (
                  <div
                    key={item}
                    className="h-20 bg-navy-200 dark:bg-navy-600 rounded-lg animate-pulse hover:scale-105 transition-transform cursor-pointer"
                    style={{ animationDelay: `${index * 100}ms` }}
                  ></div>
                ))}
              </div>
            </AnimatedCard>

            <div className="order-1 lg:order-2 animate-slide-in-right">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-navy-600 dark:bg-navy-500 rounded-xl flex items-center justify-center mr-4">
                  <Briefcase className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-3xl font-bold text-navy-900 dark:text-navy-100">Untuk UMKM</h3>
              </div>
              <ul className="space-y-4">
                {[
                  "Buat profil bisnis yang menarik",
                  "Tampilkan produk dengan gambar dan deskripsi",
                  "Upload sertifikasi usaha (NIB, Halal, BPOM)",
                  "Jangkauan pasar yang lebih luas",
                ].map((feature, index) => (
                  <li key={index} className="flex items-start group">
                    <CheckCircle className="h-6 w-6 text-green-500 mr-3 mt-0.5 flex-shrink-0 group-hover:scale-110 transition-transform" />
                    <span className="text-navy-700 dark:text-navy-300 group-hover:text-navy-900 dark:group-hover:text-navy-100 transition-colors">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <ParallaxSection speed={0.1}>
        <section id="tentang" className="py-20 px-4 bg-white dark:bg-navy-900">
          <div className="container mx-auto">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="animate-slide-in-left">
                <h2 className="text-4xl md:text-5xl font-bold text-navy-900 dark:text-navy-100 mb-8">
                  Visi & Misi <span className="text-navy-600 dark:text-navy-400">NetSkills</span>
                </h2>
                <div className="space-y-8">
                  <div className="group">
                    <h3 className="text-2xl font-semibold text-navy-600 dark:text-navy-400 mb-4 group-hover:scale-105 transition-transform flex items-center">
                      <Target className="h-6 w-6 mr-2" />
                      Visi
                    </h3>
                    <p className="text-navy-700 dark:text-navy-300 leading-relaxed text-lg">
                      Menjadi platform digital terdepan yang menghubungkan talenta terbaik dengan peluang bisnis, serta
                      memberdayakan UMKM untuk berkembang di era digital.
                    </p>
                  </div>
                  <div className="group">
                    <h3 className="text-2xl font-semibold text-navy-600 dark:text-navy-400 mb-4 group-hover:scale-105 transition-transform flex items-center">
                      <Zap className="h-6 w-6 mr-2" />
                      Misi
                    </h3>
                    <ul className="text-navy-700 dark:text-navy-300 space-y-3 text-lg">
                      {[
                        "Menyediakan platform profiling yang mudah dan profesional",
                        "Membantu UMKM memasarkan produk secara digital",
                        "Menciptakan ekosistem yang saling menguntungkan",
                        "Mendorong pertumbuhan ekonomi digital Indonesia",
                      ].map((mission, index) => (
                        <li key={index} className="flex items-start group/item">
                          <span className="text-navy-500 dark:text-navy-400 mr-3 group-hover/item:scale-125 transition-transform">
                            •
                          </span>
                          <span className="group-hover/item:text-navy-900 dark:group-hover/item:text-navy-100 transition-colors">
                            {mission}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6 animate-slide-in-right">
                {[
                  { icon: Users, count: 1000, label: "Job Seekers", color: "navy" },
                  { icon: Briefcase, count: 500, label: "UMKM", color: "navy" },
                  { icon: Star, count: 2000, label: "Produk", color: "navy" },
                  { icon: CheckCircle, count: 95, label: "Kepuasan", suffix: "%", color: "navy" },
                ].map((stat, index) => (
                  <AnimatedCard
                    key={stat.label}
                    className="p-6 text-center bg-gradient-to-br from-navy-50 to-navy-100 dark:from-navy-800 dark:to-navy-900 hover-lift border-navy-200 dark:border-navy-700"
                    style={{ animationDelay: `${index * 150}ms` }}
                  >
                    <stat.icon
                      className={`h-10 w-10 text-navy-600 dark:text-navy-400 mx-auto mb-3 animate-bounce-in`}
                    />
                    <h4 className="text-2xl font-bold text-navy-900 dark:text-navy-100 mb-1">
                      <AnimatedCounter end={stat.count} suffix={stat.suffix} />
                    </h4>
                    <p className="text-navy-600 dark:text-navy-400 text-sm">{stat.label}</p>
                  </AnimatedCard>
                ))}
              </div>
            </div>
          </div>
        </section>
      </ParallaxSection>

      {/* Community Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20">
        <div className="container mx-auto text-center">
          <div className="animate-slide-up">
            <h2 className="text-4xl md:text-5xl font-bold text-navy-900 dark:text-navy-100 mb-8">
              Bergabung dengan <span className="text-green-600 dark:text-green-400">Komunitas</span>
            </h2>
            <p className="text-xl text-navy-700 dark:text-navy-300 mb-12 max-w-3xl mx-auto leading-relaxed">
              Terhubung dengan ribuan profesional dan entrepreneur di komunitas WhatsApp NetSkills
            </p>

            <div className="grid md:grid-cols-3 gap-8 mb-12">
              {[
                {
                  icon: MessageCircle,
                  title: "Diskusi Aktif",
                  desc: "Berbagi pengalaman dan tips dengan sesama member",
                },
                { icon: Globe, title: "Networking", desc: "Bangun koneksi profesional yang berharga" },
                { icon: Shield, title: "Support 24/7", desc: "Dapatkan bantuan kapan saja dari komunitas" },
              ].map((feature, index) => (
                <AnimatedCard
                  key={feature.title}
                  className="p-6 bg-white dark:bg-navy-800 border-navy-200 dark:border-navy-700"
                  hoverScale
                >
                  <feature.icon className="h-12 w-12 text-green-600 dark:text-green-400 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-navy-900 dark:text-navy-100 mb-2">{feature.title}</h3>
                  <p className="text-navy-600 dark:text-navy-400">{feature.desc}</p>
                </AnimatedCard>
              ))}
            </div>

            <WhatsAppButton className="text-lg px-8 py-4 bg-green-500 hover:bg-green-600 text-white shadow-lg hover:shadow-xl" />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-navy-600 dark:bg-navy-800 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-navy-600 to-navy-800 dark:from-navy-800 dark:to-navy-950"></div>
        <div className="container mx-auto text-center relative z-10">
          <div className="animate-slide-up">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">Siap Bergabung dengan NetSkills?</h2>
            <p className="text-xl text-navy-100 dark:text-navy-200 mb-12 max-w-3xl mx-auto leading-relaxed">
              Mulai perjalanan digital Anda bersama ribuan talenta dan UMKM lainnya
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Button
                size="lg"
                variant="secondary"
                asChild
                className="text-lg px-8 py-4 hover-lift bg-white text-navy-900 hover:bg-navy-50"
              >
                <Link href="/auth/register">
                  <Sparkles className="mr-2 h-5 w-5" />
                  Daftar Sekarang
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-lg px-8 py-4 text-white border-white hover:bg-white hover:text-navy-900 hover-lift glass-effect bg-transparent"
                asChild
              >
                <Link href="/products">
                  <Target className="mr-2 h-5 w-5" />
                  Lihat Produk
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-navy-900 dark:bg-navy-950 text-white py-16 px-4 relative overflow-hidden">
        <div className="container mx-auto relative z-10">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div className="animate-slide-in-left">
              <div className="flex items-center space-x-3 mb-6 group">
                <Image
                  src="/images/netskills-logo.png"
                  alt="NetSkills Logo"
                  width={120}
                  height={40}
                  className="h-8 w-auto group-hover:scale-105 transition-transform filter brightness-0 invert"
                />
              </div>
              <p className="text-navy-300 dark:text-navy-400 leading-relaxed mb-4">
                Platform profiling dan pemasaran yang menghubungkan talenta dengan peluang bisnis.
              </p>
              <WhatsAppButton className="bg-green-500 hover:bg-green-600 text-white" />
            </div>

            {[
              {
                title: "Platform",
                links: [
                  { name: "Produk", href: "/products" },
                  { name: "Member", href: "/members" },
                  { name: "Daftar", href: "/auth/register" },
                ],
              },
              {
                title: "Dukungan",
                links: [
                  { name: "Bantuan", href: "#" },
                  { name: "FAQ", href: "#" },
                  { name: "Kontak", href: "#" },
                ],
              },
              {
                title: "Legal",
                links: [
                  { name: "Privasi", href: "#" },
                  { name: "Syarat", href: "#" },
                  { name: "Cookie", href: "#" },
                ],
              },
            ].map((section, index) => (
              <div
                key={section.title}
                className="animate-slide-up"
                style={{ animationDelay: `${(index + 1) * 200}ms` }}
              >
                <h4 className="font-semibold mb-4 text-lg text-white">{section.title}</h4>
                <ul className="space-y-3 text-navy-300 dark:text-navy-400">
                  {section.links.map((link) => (
                    <li key={link.name}>
                      <Link
                        href={link.href}
                        className="hover:text-white transition-colors hover:translate-x-1 inline-block"
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="border-t border-navy-700 dark:border-navy-800 pt-8 text-center text-navy-300 dark:text-navy-400 animate-slide-up">
            <p>&copy; 2024 NetSkills. All rights reserved. Made with ❤️ for Indonesia</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
