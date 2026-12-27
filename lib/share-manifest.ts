import { DISCORD_BOT_TOKEN, DISCORD_CHANNEL_ID } from "./constants"

const DISCORD_EPOCH = 1420070400000

export interface ShareManifestInfo {
  status: "found" | "not_found" | "unconfigured" | "unavailable"
  fileName?: string
  totalParts?: number
  sha256?: string
  sharedAt: string | null
  expiresAt?: string | null
  isExpired?: boolean
}

export function isValidMessageId(id: string): boolean {
  return /^\d{15,22}$/.test(id)
}

/** Discord snowflake ID'lerinin ilk 42 bitinde oluşturulma zamanı (ms) bulunur. */
export function snowflakeToDate(id: string): string | null {
  try {
    const ms = Number(BigInt(id) >> BigInt(22)) + DISCORD_EPOCH
    if (!Number.isFinite(ms) || ms < DISCORD_EPOCH || ms > Date.now() + 86_400_000) return null
    return formatDate(new Date(ms))
  } catch {
    return null
  }
}

function formatDate(date: Date): string {
  return new Intl.DateTimeFormat("en-US", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "UTC",
    timeZoneName: "short",
  }).format(date)
}

/** Discord CDN ek URL'lerindeki ?ex=<hex_unix_seconds> parametresinden geçerlilik süresini çözer. */
function parseDiscordExpiry(partUrl: string): { expiresAt: string; isExpired: boolean } | null {
  try {
    const u = new URL(partUrl)
    const exHex = u.searchParams.get("ex")
    if (!exHex || !/^[0-9a-fA-F]+$/.test(exHex)) return null
    const exMs = parseInt(exHex, 16) * 1000
    if (!Number.isFinite(exMs) || exMs < DISCORD_EPOCH) return null
    return {
      expiresAt: formatDate(new Date(exMs)),
      isExpired: exMs < Date.now(),
    }
  } catch {
    return null
  }
}

/**
 * Paylaşım manifestini (.links.txt) sunucu tarafında okuyup dosya adını, parça sayısını,
 * SHA-256 özetini ve CDN bağlantı geçerlilik süresini çıkarır.
 * Ortam değişkenleri yoksa ya da Discord yanıt vermezse güvenli şekilde yedek duruma düşer.
 */
export async function fetchShareManifest(messageId: string): Promise<ShareManifestInfo> {
  const sharedAt = snowflakeToDate(messageId)

  if (!DISCORD_BOT_TOKEN || !DISCORD_CHANNEL_ID) {
    return { status: "unconfigured", sharedAt }
  }

  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), 4500)

  try {
    const msgRes = await fetch(
      `https://discord.com/api/v10/channels/${DISCORD_CHANNEL_ID}/messages/${messageId}`,
      {
        headers: { Authorization: `Bot ${DISCORD_BOT_TOKEN}` },
        signal: controller.signal,
        next: { revalidate: 120 },
      },
    )

    if (msgRes.status === 404) {
      return { status: "not_found", sharedAt }
    }
    if (!msgRes.ok) {
      return { status: "unavailable", sharedAt }
    }

    const msg = (await msgRes.json()) as {
      timestamp?: string
      attachments?: Array<{ filename: string; url: string; size: number }>
    }

    const msgDate = msg.timestamp ? formatDate(new Date(msg.timestamp)) : sharedAt
    const attachment = msg.attachments?.[0]
    if (!attachment || !attachment.filename.endsWith(".txt")) {
      return { status: "not_found", sharedAt: msgDate }
    }

    const fallbackName = attachment.filename.replace(/\.links\.txt$/i, "").replace(/\.txt$/i, "")

    const txtRes = await fetch(attachment.url, {
      signal: controller.signal,
      next: { revalidate: 120 },
    })

    if (!txtRes.ok) {
      return {
        status: "found",
        fileName: fallbackName || undefined,
        sharedAt: msgDate,
      }
    }

    const content = await txtRes.text()
    const lines = content
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean)

    const totalParts = Number.parseInt(lines[0] || "", 10)
    const fileName = lines[1] || fallbackName || undefined
    const sha256 = lines[2] && /^[a-f0-9]{64}$/i.test(lines[2]) ? lines[2] : undefined

    let expiry: { expiresAt: string; isExpired: boolean } | null = null
    if (lines[3]) {
      try {
        const firstPart = JSON.parse(lines[3]) as { partUrl?: string }
        if (firstPart.partUrl) {
          expiry = parseDiscordExpiry(firstPart.partUrl)
        }
      } catch {
        // Ignore malformed part line
      }
    }

    return {
      status: "found",
      fileName,
      totalParts: Number.isFinite(totalParts) && totalParts > 0 ? totalParts : undefined,
      sha256,
      sharedAt: msgDate,
      expiresAt: expiry?.expiresAt ?? null,
      isExpired: expiry?.isExpired ?? false,
    }
  } catch {
    return { status: "unavailable", sharedAt }
  } finally {
    clearTimeout(timeout)
  }
}
