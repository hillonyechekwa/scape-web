"use client"

import type React from "react"

import type { ButtonHTMLAttributes } from "react"

interface AuthButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode
  loading?: boolean
  variant?: "primary" | "secondary"
}

export function AuthButton({ children, loading, variant = "primary", className, ...props }: AuthButtonProps) {
  const baseStyles = "w-full py-3 rounded-lg font-semibold transition-all duration-200"
  const variants = {
    primary: "bg-gradient-to-r from-purple-500 to-blue-500 text-white hover:shadow-lg hover:scale-105",
    secondary: "bg-gray-200 text-gray-800 hover:bg-gray-300",
  }

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${loading ? "opacity-50 cursor-not-allowed" : ""} ${className}`}
      disabled={loading}
      {...props}
    >
      {loading ? "Loading..." : children}
    </button>
  )
}
