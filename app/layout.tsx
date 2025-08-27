import type React from "react"
import type { Metadata } from "next"
import { Inter, Playfair_Display } from "next/font/google"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
})

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
})

export const metadata: Metadata = {
  title: "Ashwajit Tayade - The Developer Herald",
  description:
    "Full-stack developer crafting scalable, thoughtful software. Explore my comprehensive portfolio of innovative projects, technical expertise, and latest insights.",
  keywords: [
    "Full Stack Developer",
    "React",
    "Node.js",
    "TypeScript",
    "Portfolio",
    "Software Engineer",
    "Web Development",
    "JavaScript",
    "Python",
    "Cloud Computing",
  ],
  authors: [{ name: "Ashwajit Tayade" }],
  creator: "Ashwajit Tayade",
  openGraph: {
    title: "Ashwajit Tayade - Full Stack Developer",
    description: "Crafting scalable, thoughtful software with modern technologies",
    type: "website",
  },
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className={inter.className}>{children}</body>
    </html>
  )
}
