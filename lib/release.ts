export const GITHUB_REPO = "https://github.com/KeremKuyucu/DiscordStorage"
export const GITHUB_RELEASES = `${GITHUB_REPO}/releases/latest`

export interface ReleaseInfo {
  /** GitHub'a ulaşılamadıysa null; sayfa o zaman sürümü göstermez. */
  version: string | null
  pageUrl: string
  windowsUrl: string
  androidUrl: string
}

/** Son sürümü ve indirme adreslerini GitHub'dan okur; sonuç bir saat önbellekte kalır. */
export async function getLatestRelease(): Promise<ReleaseInfo> {
  const fallback: ReleaseInfo = {
    version: null,
    pageUrl: GITHUB_RELEASES,
    windowsUrl: GITHUB_RELEASES,
    androidUrl: GITHUB_RELEASES,
  }

  try {
    const res = await fetch("https://api.github.com/repos/KeremKuyucu/DiscordStorage/releases/latest", {
      headers: { Accept: "application/vnd.github+json" },
      signal: AbortSignal.timeout(4500),
      next: { revalidate: 3600 },
    })
    if (!res.ok) return fallback

    const release = (await res.json()) as {
      tag_name: string
      html_url: string
      assets: Array<{ name: string; browser_download_url: string }>
    }
    const asset = (ending: string) =>
      release.assets.find((a) => a.name.endsWith(ending))?.browser_download_url ?? release.html_url

    return {
      version: release.tag_name.replace(/^v/, ""),
      pageUrl: release.html_url,
      windowsUrl: asset("_Installer.exe"),
      androidUrl: asset("_universal.apk"),
    }
  } catch {
    return fallback
  }
}
