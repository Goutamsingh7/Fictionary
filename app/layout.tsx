import type React from "react"
import type { Metadata, Viewport } from "next"
import { VT323 } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { GameProvider } from "@/contexts/game-context"

const vt323 = VT323({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-vt323",
})

export const metadata: Metadata = {
  title: "FICTIONARY - Multiverse Quiz Experience",
  description: "Guess. Level Up. Dominate the Multiverse. A next-gen competitive quiz platform.",
    generator: 'v0.app'
}

export const viewport: Viewport = {
  themeColor: "#0a0a1a",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${vt323.className} antialiased`}>
        <GameProvider>{children}</GameProvider>
        <Analytics />
      </body>
    </html>
  )
}
