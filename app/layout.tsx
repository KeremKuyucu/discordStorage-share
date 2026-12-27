import type { Metadata, Viewport } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { OG_IMAGE } from "@/lib/og"
import "./globals.css"

export const metadata: Metadata = {
  metadataBase: new URL("https://discordstorage-share.vercel.app"),
  title: "DiscordStorage — Turn your Discord server into a cloud drive",
  description:
    "Open source file storage for Windows and Android on your own Discord server. Large file uploads, SHA-256 verification, multi-device sync and share links.",
  keywords: ["discord", "storage", "discordstorage", "file sharing", "cloud", "windows", "android"],
  openGraph: {
    title: "DiscordStorage",
    description:
      "Use your own private Discord server as a cloud drive with folders, previews and share links.",
    type: "website",
    images: [OG_IMAGE],
  },
  twitter: { card: "summary_large_image" },
}

export const viewport: Viewport = {
  themeColor: "#0b0f19",
  colorScheme: "dark",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  )
}
