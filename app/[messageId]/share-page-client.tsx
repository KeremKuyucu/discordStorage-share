"use client"

import { useState } from "react"
import Link from "next/link"
import {
  AlertTriangle,
  ArrowLeft,
  CalendarClock,
  Check,
  ChevronDown,
  Clock,
  CloudDownload,
  Copy,
  File,

  FileArchive,
  FileAudio,
  FileCode,
  FileImage,
  FileText,
  FileVideo,
  Layers,
  Monitor,
  
  Rocket,
  ShieldCheck,
  Smartphone,
} from "lucide-react"
import { Backdrop, Footer, Nav } from "@/components/site/chrome"
import type { ReleaseInfo } from "@/lib/release"
import type { ShareManifestInfo } from "@/lib/share-manifest"

interface SharePageClientProps {
  messageId: string
  manifest: ShareManifestInfo
  release: ReleaseInfo
}

function FileTypeIcon({ fileName }: { fileName?: string }) {
  const ext = fileName?.split(".").pop()?.toLowerCase() ?? ""
  if (["mp4", "mkv", "mov", "avi", "webm"].includes(ext)) return <FileVideo size={26} />
  if (["png", "jpg", "jpeg", "webp", "gif", "svg", "bmp"].includes(ext)) return <FileImage size={26} />
  if (["zip", "rar", "7z", "tar", "gz", "xz"].includes(ext)) return <FileArchive size={26} />
  if (["mp3", "wav", "flac", "ogg", "m4a", "aac"].includes(ext)) return <FileAudio size={26} />
  if (["pdf", "txt", "md", "doc", "docx", "pptx", "xlsx", "csv"].includes(ext)) return <FileText size={26} />
  if (["js", "ts", "tsx", "py", "dart", "json", "html", "css", "rs", "go", "c", "cpp"].includes(ext)) {
    return <FileCode size={26} />
  }
  if (fileName) return <File size={26} />
  return <CloudDownload size={27} />
}

async function writeClipboard(text: string) {
  try {
    await navigator.clipboard.writeText(text)
  } catch {
    const el = document.createElement("textarea")
    el.value = text
    el.style.position = "fixed"
    el.style.opacity = "0"
    document.body.appendChild(el)
    el.select()
    document.execCommand("copy")
    document.body.removeChild(el)
  }
}

export default function SharePageClient({ messageId, manifest, release }: SharePageClientProps) {
  const [copiedId, setCopiedId] = useState(false)
  const [copiedHash, setCopiedHash] = useState(false)
  const [launching, setLaunching] = useState(false)
  const [launched, setLaunched] = useState(false)

  const copyId = async () => {
    await writeClipboard(messageId)
    setCopiedId(true)
    setTimeout(() => setCopiedId(false), 2200)
  }

  const copyHash = async () => {
    if (!manifest.sha256) return
    await writeClipboard(manifest.sha256)
    setCopiedHash(true)
    setTimeout(() => setCopiedHash(false), 2200)
  }

  const openApp = async () => {
    await copyId()
    setLaunching(true)
    setLaunched(true)
    window.location.href = `discordstorage://${messageId}`
    setTimeout(() => setLaunching(false), 1800)
  }

  if (manifest.status === "not_found") {
    return (
      <>
        <Backdrop />
        <div className="page">
          <Nav minimal version={release.version} />
          <main className="share">
            <div className="share-card fade-up">
              <div className="share-card__header">
                <div className="file-badge file-badge--warn">
                  <AlertTriangle size={26} />
                </div>
                <div className="share-card__kicker">Not found</div>
                <h1 className="share-card__title">This share is no longer available</h1>
                <p className="share-card__sub">
                  The link may be wrong, or the share may have been deleted. Ask the sender for a new share link.
                </p>
              </div>
              <div className="share-card__body">
                <Link href="/" className="btn btn--secondary btn--block">
                  <ArrowLeft size={16} />
                  Back to home
                </Link>
              </div>
            </div>
          </main>
          <Footer />
        </div>
      </>
    )
  }

  const isExpired = Boolean(manifest.isExpired)
  const shortHash = manifest.sha256
    ? `${manifest.sha256.slice(0, 8)}…${manifest.sha256.slice(-6)}`
    : null

  return (
    <>
      <Backdrop />
      <div className="page">
        <Nav minimal version={release.version} />

        <main className="share">
          <div className="share-card fade-up">
            <div className="share-card__header">
              <div className={`file-badge ${isExpired ? "file-badge--warn" : ""}`}>
                {isExpired ? <AlertTriangle size={26} /> : <FileTypeIcon fileName={manifest.fileName} />}
              </div>

              <div className="share-card__kicker">
                {isExpired ? "May have expired" : "Shared file"}
              </div>

              <h1 className="share-card__title">
                {manifest.fileName ?? "A file was shared with you"}
              </h1>

              <p className="share-card__sub">
                {isExpired
                  ? "The Discord download links seem to have expired. Ask the sender for a new link."
                  : "DiscordStorage downloads the file and verifies it with SHA-256."}
              </p>

              <div className="meta-row">
                {manifest.sharedAt && (
                  <span className="meta-pill" title="Shared on">
                    <CalendarClock size={13} />
                    {manifest.sharedAt}
                  </span>
                )}

                {manifest.totalParts && (
                  <span className="meta-pill">
                    <Layers size={13} />
                    {manifest.totalParts === 1 ? "1 part" : `${manifest.totalParts} parts`}
                  </span>
                )}

                {shortHash && (
                  <button
                    type="button"
                    onClick={copyHash}
                    className={`meta-pill meta-pill--btn ${copiedHash ? "meta-pill--ok" : ""}`}
                    title={`Copy SHA-256: ${manifest.sha256}`}
                  >
                    {copiedHash ? <Check size={13} /> : <ShieldCheck size={13} />}
                    {copiedHash ? "SHA-256 copied" : `SHA-256: ${shortHash}`}
                  </button>
                )}

                {manifest.expiresAt && (
                  <span className={`meta-pill ${isExpired ? "meta-pill--warn" : ""}`}>
                    <Clock size={13} />
                    {isExpired ? "Expired" : `Expires ${manifest.expiresAt}`}
                  </span>
                )}
              </div>
            </div>

            <div className="share-card__body">
              {isExpired && (
                <div className="notice notice--warn" role="alert">
                  <AlertTriangle size={16} />
                  <div>
                    Share links are temporary because Discord limits how long its file links work. The owner needs to press <strong>Share</strong> in the app again.
                  </div>
                </div>
              )}

              <div>
                <div className="field-label">
                  <span>File ID</span>
                  <span style={{ fontWeight: 500, textTransform: "none", letterSpacing: 0 }}>
                    Click to copy
                  </span>
                </div>
                <button
                  type="button"
                  className="id-field"
                  onClick={copyId}
                  aria-label={`Copy file ID: ${messageId}`}
                >
                  <span className="id-field__value">{messageId}</span>
                  <span className={`id-field__btn ${copiedId ? "is-copied" : ""}`}>
                    {copiedId ? (
                      <>
                        <Check size={14} /> Copied
                      </>
                    ) : (
                      <>
                        <Copy size={14} /> Copy
                      </>
                    )}
                  </span>
                </button>
              </div>

              <button
                type="button"
                onClick={openApp}
                className={`btn btn--lg btn--block ${launching ? "btn--success" : "btn--primary"}`}
                id="open-in-app-btn"
              >
                {launching ? (
                  <>
                    <Check size={18} />
                    Opening the app…
                  </>
                ) : (
                  <>
                    <Rocket size={18} />
                    Open in DiscordStorage
                  </>
                )}
              </button>

              {launched && (
                <div className="notice" role="status">
                  <Check size={16} />
                  <div>
                    <strong>ID copied to the clipboard.</strong> The app will ask you to confirm the download. If nothing
                    opened, the app may not be installed; you can download it below.
                  </div>
                </div>
              )}

              <div className="divider-text">don&apos;t have the app?</div>

              <div className="platforms">
                <a href={release.windowsUrl} className="btn btn--secondary">
                  <Monitor size={17} />
                  Windows
                </a>
                <a href={release.androidUrl} className="btn btn--secondary">
                  <Smartphone size={17} />
                  Android
                </a>
              </div>

              {!manifest.expiresAt && (
                <p className="ephemeral-note">
                  <Clock size={13} />
                  Share links expire after about 24 hours.
                </p>
              )}
            </div>
          </div>

          <details className="howto">
            <summary>
              How to download manually
              <ChevronDown size={15} />
            </summary>
            <ol className="howto__list">
              <li>
                <span className="howto__n">1</span>
                <div>
                  <h4>Install and open the app</h4>
                  <p>
                    Download DiscordStorage for Windows 10+ or Android 10+ with the buttons above, then open it.
                  </p>
                </div>
              </li>
              <li>
                <span className="howto__n">2</span>
                <div>
                  <h4>Copy the file ID</h4>
                  <p>Click the ID box above to copy the ID to your clipboard.</p>
                </div>
              </li>
              <li>
                <span className="howto__n">3</span>
                <div>
                  <h4>Download from the app</h4>
                  <p>
                    Press{" "}
                    <span className="inline-chip">
                      <CloudDownload size={12} /> Download shared file
                    </span>{" "}
                    in the top bar, paste the ID and click <strong>Download</strong>. The file is verified and saved to your
                    Downloads folder.
                  </p>
                </div>
              </li>
            </ol>
          </details>
        </main>

        <Footer />
      </div>
    </>
  )
}
