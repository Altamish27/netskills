"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { useTheme } from "next-themes"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/ui/theme-toggle"
import { WhatsAppButton } from "@/components/ui/whatsapp-button"
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Menu, Users, Package, Info, Home, Sparkles } from "lucide-react"

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const { theme } = useTheme()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navItems = [
    {
      title: "Beranda",
      href: "/",
      icon: Home,
      description: "Kembali ke halaman utama",
    },
    {
      title: "Fitur",
      href: "#fitur",
      icon: Sparkles,
      description: "Lihat fitur-fitur unggulan",
    },
    {
      title: "Tentang",
      href: "#tentang",
      icon: Info,
      description: "Pelajari lebih lanjut tentang NetSkills",
    },
    {
      title: "Produk",
      href: "/products",
      icon: Package,
      description: "Jelajahi produk UMKM",
    },
    {
      title: "Member",
      href: "/members",
      icon: Users,
      description: "Temukan talenta dan UMKM",
    },
  ]

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/95 dark:bg-navy-900/95 backdrop-blur-md shadow-lg border-b border-navy-200 dark:border-navy-700"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="relative">
              <Image
                src="/images/netskills-logo.png"
                alt="NetSkills Logo"
                width={120}
                height={40}
                className="h-10 w-auto group-hover:scale-105 transition-transform duration-300"
              />
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            <NavigationMenu>
              <NavigationMenuList className="space-x-2">
                {navItems.map((item) => (
                  <NavigationMenuItem key={item.title}>
                    <NavigationMenuLink asChild>
                      <Link
                        href={item.href}
                        className="group inline-flex h-10 w-max items-center justify-center rounded-md bg-transparent px-4 py-2 text-sm font-medium text-navy-700 dark:text-navy-200 transition-colors hover:bg-navy-100 dark:hover:bg-navy-800 hover:text-navy-900 dark:hover:text-navy-100 focus:bg-navy-100 dark:focus:bg-navy-800 focus:text-navy-900 dark:focus:text-navy-100 focus:outline-none disabled:pointer-events-none disabled:opacity-50"
                      >
                        <item.icon className="h-4 w-4 mr-2" />
                        {item.title}
                      </Link>
                    </NavigationMenuLink>
                  </NavigationMenuItem>
                ))}
              </NavigationMenuList>
            </NavigationMenu>
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center space-x-4">
            <ThemeToggle />

            <div className="hidden md:block">
              <WhatsAppButton className="h-9 text-sm px-3" />
            </div>

            <div className="hidden lg:flex items-center space-x-3">
              <Button
                variant="outline"
                asChild
                className="border-navy-300 text-navy-700 hover:bg-navy-50 dark:border-navy-600 dark:text-navy-200 dark:hover:bg-navy-800 bg-transparent"
              >
                <Link href="/auth/login">Masuk</Link>
              </Button>
              <Button asChild className="bg-navy-600 hover:bg-navy-700 text-white">
                <Link href="/auth/register">Daftar</Link>
              </Button>
            </div>

            {/* Mobile Menu */}
            <Sheet>
              <SheetTrigger asChild className="lg:hidden">
                <Button variant="ghost" size="sm" className="h-9 w-9 px-0">
                  <Menu className="h-5 w-5" />
                  <span className="sr-only">Toggle menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-80 bg-white dark:bg-navy-900">
                <div className="flex flex-col space-y-4 mt-8">
                  {navItems.map((item) => (
                    <Link
                      key={item.title}
                      href={item.href}
                      className="flex items-center space-x-3 p-3 rounded-lg hover:bg-navy-50 dark:hover:bg-navy-800 transition-colors"
                    >
                      <item.icon className="h-5 w-5 text-navy-600 dark:text-navy-400" />
                      <div>
                        <div className="font-medium text-navy-900 dark:text-navy-100">{item.title}</div>
                        <div className="text-sm text-navy-600 dark:text-navy-400">{item.description}</div>
                      </div>
                    </Link>
                  ))}

                  <div className="border-t border-navy-200 dark:border-navy-700 pt-4 space-y-3">
                    <WhatsAppButton className="w-full" />
                    <Button variant="outline" asChild className="w-full bg-transparent">
                      <Link href="/auth/login">Masuk</Link>
                    </Button>
                    <Button asChild className="w-full bg-navy-600 hover:bg-navy-700">
                      <Link href="/auth/register">Daftar</Link>
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  )
}
