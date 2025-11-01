import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { Providers } from "./providers"
import FloatingButtons from "@/components/floating-buttons"
import "./globals.css"

// Font setup
const geist = Geist({ subsets: ["latin"] })
const geistMono = Geist_Mono({ subsets: ["latin"] })

// Metadata
export const metadata: Metadata = {
  title: "Elixir Healthcare - Connect with Doctors",
  description:
    "Elixir connects patients with healthcare professionals for seamless, secure medical consultations",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geist.className} font-sans antialiased`}>
        <Providers>
          {children}
          <FloatingButtons />
          <Analytics />
        </Providers>
      </body>
    </html>
  )
}
