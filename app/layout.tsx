import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import "./globals.css"
import { DataProvider } from '@/src/contexts/DataContext'
import { AuthProvider } from '@/src/providers/AuthProvider'

const geist = Geist({ subsets: ["latin"] })
const geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "EarlyScape AI Career Counsellor",
  description: "EarlyScape Dashboard - Manage your academic journey",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${geist.className} font-sans antialiased`}>
        <AuthProvider>
          <DataProvider>
            {children}
            {/* <Analytics /> */}
          </DataProvider>
        </AuthProvider>
      </body>
    </html>
  )
}