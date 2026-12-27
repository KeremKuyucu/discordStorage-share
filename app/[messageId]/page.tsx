import { notFound } from "next/navigation"
import type { Metadata } from "next"
import { fetchShareManifest, isValidMessageId } from "@/lib/share-manifest"
import SharePageClient from "./share-page-client"

interface PageProps {
  params: Promise<{ messageId: string }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { messageId } = await params

  if (!messageId || !isValidMessageId(messageId)) {
    return {
      title: "Sayfa bulunamadı — DiscordStorage",
      description: "Geçersiz veya eksik paylaşım bağlantısı.",
    }
  }

  const info = await fetchShareManifest(messageId)

  if (info.status === "not_found") {
    return {
      title: "Paylaşım bulunamadı — DiscordStorage",
      description: "Bu paylaşım bağlantısı kaldırılmış veya geçersiz olabilir.",
    }
  }

  const fileTitle = info.fileName
    ? `${info.fileName} — DiscordStorage`
    : "Paylaşılan Dosya — DiscordStorage"

  const description = info.fileName
    ? `${info.fileName} dosyası DiscordStorage ile paylaşıldı. Uygulamada açıp indirebilirsin.`
    : `DiscordStorage üzerinden paylaşılan dosya (ID: ${messageId}). Uygulamada açıp indirebilirsin.`

  return {
    title: fileTitle,
    description,
    openGraph: {
      title: info.fileName ?? "Seninle bir dosya paylaşıldı",
      description,
      type: "website",
    },
  }
}

export default async function SharePage({ params }: PageProps) {
  const { messageId } = await params

  if (!messageId || !isValidMessageId(messageId)) {
    notFound()
  }

  const manifest = await fetchShareManifest(messageId)

  return <SharePageClient messageId={messageId} manifest={manifest} />
}
