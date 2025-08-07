"use client"

import type React from "react"

import { useState } from "react"
import { Card } from "@/components/ui/card"

interface AnimatedCardProps {
  children: React.ReactNode
  className?: string
  hoverScale?: boolean
  glowEffect?: boolean
}

export function AnimatedCard({ children, className = "", hoverScale = true, glowEffect = false }: AnimatedCardProps) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <Card
      className={`
        transition-all duration-300 ease-out
        ${hoverScale ? "hover:scale-105 hover:-translate-y-2" : ""}
        ${glowEffect ? "hover:shadow-2xl hover:shadow-blue-500/25" : "hover:shadow-xl"}
        ${isHovered ? "border-blue-200" : ""}
        ${className}
      `}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {children}
    </Card>
  )
}
