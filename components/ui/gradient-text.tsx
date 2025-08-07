import type React from "react"
interface GradientTextProps {
  children: React.ReactNode
  className?: string
}

export function GradientText({ children, className = "" }: GradientTextProps) {
  return (
    <span
      className={`bg-gradient-to-r from-blue-600 via-purple-600 to-green-600 bg-clip-text text-transparent ${className}`}
    >
      {children}
    </span>
  )
}
