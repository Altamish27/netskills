"use client"

import { useEffect, useState } from "react"

export function FloatingElements() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {/* Floating circles */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-blue-200/20 rounded-full animate-float-slow"></div>
      <div className="absolute top-40 right-20 w-16 h-16 bg-green-200/20 rounded-full animate-float-medium"></div>
      <div className="absolute bottom-40 left-20 w-12 h-12 bg-purple-200/20 rounded-full animate-float-fast"></div>
      <div className="absolute bottom-20 right-40 w-24 h-24 bg-yellow-200/20 rounded-full animate-float-slow"></div>

      {/* Floating shapes */}
      <div className="absolute top-60 left-1/4 w-8 h-8 bg-blue-300/30 rotate-45 animate-float-medium"></div>
      <div className="absolute top-80 right-1/3 w-6 h-6 bg-green-300/30 rotate-12 animate-float-fast"></div>
    </div>
  )
}
