import type { Metadata, Viewport } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import "./globals.css"

export const metadata: Metadata = {
  title: "DiscordStorage — Discord sunucunu bulut sürücüne dönüştür",
  description:
    "Windows ve Android için açık kaynaklı DiscordStorage istemcisi ve dosya paylaşım portalı. Parçalı yükleme, SHA-256 doğrulama, çoklu cihaz senkronizasyonu.",
  keywords: ["discord", "storage", "discordstorage", "file sharing", "cloud", "windows", "android"],
  openGraph: {
    title: "DiscordStorage",
    description:
      "Kendi özel Discord sunucunu klasörlü, önizlemeli ve paylaşım linkli bulut sürücüne dönüştür.",
    type: "website",
  },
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
    <html lang="tr" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  )
}
