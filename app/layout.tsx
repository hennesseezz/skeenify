import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { AuthProvider } from "@/contexts/auth-context"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Skeenify",
  description: "Get personalized skincare recommendations based on your skin type and concerns",
  generator: "v0.app",
  icons: {
    icon: [
      {
        url: "/skincare_icon_svg.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/skincare_icon_svg.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/skincare_icon_svg.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased`}>
        <AuthProvider>
          {children}
        </AuthProvider>
        <Analytics />
      </body>
    </html>
  )
}
