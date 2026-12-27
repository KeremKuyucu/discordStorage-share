import { notFound } from "next/navigation"
import type { Metadata } from "next"
import { fetchShareManifest, isValidMessageId } from "@/lib/share-manifest"
import { OG_IMAGE } from "@/lib/og"
import { getLatestRelease } from "@/lib/release"
import SharePageClient from "./share-page-client"

interface PageProps {
  params: Promise<{ messageId: string }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { messageId } = await params

  if (!messageId || !isValidMessageId(messageId)) {
    return {
      title: "Page not found — DiscordStorage",
      description: "This share link is invalid or incomplete.",
    }
  }

  const info = await fetchShareManifest(messageId)

  if (info.status === "not_found") {
    return {
      title: "Share not found — DiscordStorage",
      description: "This share link may be invalid or removed.",
    }
  }

  const fileTitle = info.fileName
    ? `${info.fileName} — DiscordStorage`
    : "Shared file — DiscordStorage"

  const description = info.fileName
    ? `${info.fileName} was shared with DiscordStorage. Open it in the app to download.`
    : "A file was shared with DiscordStorage. Open it in the app to download."

  return {
    title: fileTitle,
    description,
    openGraph: {
      title: info.fileName ?? "A file was shared with you",
      description,
      type: "website",
      images: [OG_IMAGE],
    },
  }
}

export default async function SharePage({ params }: PageProps) {
  const { messageId } = await params

  if (!messageId || !isValidMessageId(messageId)) {
    notFound()
  }

  const [manifest, release] = await Promise.all([fetchShareManifest(messageId), getLatestRelease()])

  return <SharePageClient messageId={messageId} manifest={manifest} release={release} />
}
