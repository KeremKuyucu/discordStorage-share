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
  Download,
  File,
  FileArchive,
  FileAudio,
  FileCode,
  FileImage,
  FileText,
  FileVideo,
  Layers,
  Rocket,
  ShieldCheck,
} from "lucide-react"
import { Backdrop, Footer, GITHUB_RELEASES, Nav } from "@/components/site/chrome"
import type { ShareManifestInfo } from "@/lib/share-manifest"

interface SharePageClientProps {
  messageId: string
  manifest: ShareManifestInfo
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

export default function SharePageClient({ messageId, manifest }: SharePageClientProps) {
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
          <Nav minimal />
          <main className="share">
            <div className="share-card fade-up">
              <div className="share-card__header">
                <div className="file-badge file-badge--warn">
                  <AlertTriangle size={26} />
                </div>
                <div className="share-card__kicker">Bulunamadı</div>
                <h1 className="share-card__title">Bu paylaşım artık mevcut değil</h1>
                <p className="share-card__sub">
                  Bağlantı hatalı olabilir veya paylaşım kaydı silinmiş olabilir. Dosyayı gönderen
                  kişiden yeni bir paylaşım linki isteyebilirsin.
                </p>
              </div>
              <div className="share-card__body">
                <Link href="/" className="btn btn--secondary btn--block">
                  <ArrowLeft size={16} />
                  Ana sayfaya dön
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
        <Nav minimal />

        <main className="share">
          <div className="share-card fade-up">
            <div className="share-card__header">
              <div className={`file-badge ${isExpired ? "file-badge--warn" : ""}`}>
                {isExpired ? <AlertTriangle size={26} /> : <FileTypeIcon fileName={manifest.fileName} />}
              </div>

              <div className="share-card__kicker">
                {isExpired ? "Süresi dolmuş olabilir" : "Paylaşılan dosya"}
              </div>

              <h1 className="share-card__title">
                {manifest.fileName ?? "Seninle bir dosya paylaşıldı"}
              </h1>

              <p className="share-card__sub">
                {isExpired
                  ? "Discord CDN indirme bağlantılarının süresi dolmuş görünüyor. Gönderenden yeni link isteyebilirsin."
                  : "DiscordStorage ile indirilir, parçalar birleştirilir ve SHA-256 ile doğrulanır."}
              </p>

              <div className="meta-row">
                {manifest.sharedAt && (
                  <span className="meta-pill" title="Paylaşım tarihi">
                    <CalendarClock size={13} />
                    {manifest.sharedAt}
                  </span>
                )}

                {manifest.totalParts && (
                  <span className="meta-pill">
                    <Layers size={13} />
                    {manifest.totalParts === 1 ? "Tek parça" : `${manifest.totalParts} parça`}
                  </span>
                )}

                {shortHash && (
                  <button
                    type="button"
                    onClick={copyHash}
                    className={`meta-pill meta-pill--btn ${copiedHash ? "meta-pill--ok" : ""}`}
                    title={`SHA-256 kopyala: ${manifest.sha256}`}
                  >
                    {copiedHash ? <Check size={13} /> : <ShieldCheck size={13} />}
                    {copiedHash ? "SHA-256 kopyalandı" : `SHA-256: ${shortHash}`}
                  </button>
                )}

                {manifest.expiresAt && (
                  <span className={`meta-pill ${isExpired ? "meta-pill--warn" : ""}`}>
                    <Clock size={13} />
                    {isExpired ? "Süresi doldu" : `Geçerlilik: ${manifest.expiresAt}`}
                  </span>
                )}
              </div>
            </div>

            <div className="share-card__body">
              {isExpired && (
                <div className="notice notice--warn" role="alert">
                  <AlertTriangle size={16} />
                  <div>
                    Paylaşım bağlantıları Discord CDN limitleri nedeniyle geçicidir. Dosya sahibinin
                    uygulamadan tekrar <strong>Paylaş</strong> demesi gerekir.
                  </div>
                </div>
              )}

              <div>
                <div className="field-label">
                  <span>Dosya ID</span>
                  <span style={{ fontWeight: 500, textTransform: "none", letterSpacing: 0 }}>
                    Kopyalamak için tıkla
                  </span>
                </div>
                <button
                  type="button"
                  className="id-field"
                  onClick={copyId}
                  aria-label={`Dosya ID'sini kopyala: ${messageId}`}
                >
                  <span className="id-field__value">{messageId}</span>
                  <span className={`id-field__btn ${copiedId ? "is-copied" : ""}`}>
                    {copiedId ? (
                      <>
                        <Check size={14} /> Kopyalandı
                      </>
                    ) : (
                      <>
                        <Copy size={14} /> Kopyala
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
                    Uygulama açılıyor…
                  </>
                ) : (
                  <>
                    <Rocket size={18} />
                    DiscordStorage&apos;da Aç
                  </>
                )}
              </button>

              {launched && (
                <div className="notice" role="status">
                  <Check size={16} />
                  <div>
                    <strong>ID panoya kopyalandı.</strong> Uygulama açıldığında indirme onayı
                    görünecek. Açılmadıysa uygulama yüklü olmayabilir —{" "}
                    <a href={GITHUB_RELEASES} target="_blank" rel="noopener noreferrer">
                      Windows veya Android için indir
                    </a>
                    .
                  </div>
                </div>
              )}

              <div className="divider-text">uygulaman yok mu?</div>

              <a
                href={GITHUB_RELEASES}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--secondary btn--block"
              >
                <Download size={17} />
                Uygulamayı İndir (Windows · Android)
              </a>

              {!manifest.expiresAt && (
                <p className="ephemeral-note">
                  <Clock size={13} />
                  Paylaşım linkleri birkaç gün geçerlidir.
                </p>
              )}
            </div>
          </div>

          <details className="howto">
            <summary>
              Elle nasıl indirilir?
              <ChevronDown size={15} />
            </summary>
            <ol className="howto__list">
              <li>
                <span className="howto__n">1</span>
                <div>
                  <h4>Uygulamayı kur ve aç</h4>
                  <p>
                    DiscordStorage&apos;ı Windows 10+ veya Android 10+ cihazına GitHub Releases
                    sayfasından indirip aç.
                  </p>
                </div>
              </li>
              <li>
                <span className="howto__n">2</span>
                <div>
                  <h4>Dosya ID&apos;sini kopyala</h4>
                  <p>Yukarıdaki ID kutusuna tıkla; 17–20 haneli kimlik panoya kopyalanır.</p>
                </div>
              </li>
              <li>
                <span className="howto__n">3</span>
                <div>
                  <h4>Uygulamadan indir</h4>
                  <p>
                    Üst çubuktaki{" "}
                    <span className="inline-chip">
                      <CloudDownload size={12} /> Paylaşılan dosyayı indir
                    </span>{" "}
                    simgesine bas, ID&apos;yi yapıştır ve <strong>İndir</strong>&apos;e tıkla. Dosya
                    doğrulanarak İndirilenler klasörüne kaydedilir.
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
