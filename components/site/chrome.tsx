import Link from "next/link"
import type { SVGProps } from "react"
import { GITHUB_RELEASES, GITHUB_REPO } from "@/lib/release"

export function GitHubIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
    </svg>
  )
}

export function Backdrop() {
  return (
    <div className="backdrop" aria-hidden="true">
      <div className="backdrop__grid" />
      <div className="backdrop__radial" />
    </div>
  )
}

export function Nav({ minimal = false, version }: { minimal?: boolean; version: string | null }) {
  return (
    <header className="nav">
      <div className="wrap nav__inner">
        <Link href="/" className="brand" aria-label="DiscordStorage home">
          <img src="/logo.png" alt="" width={30} height={30} className="brand__img" />
          <span>DiscordStorage</span>
          {version && <span className="brand__ver">v{version}</span>}
        </Link>

        <nav className="nav__links" aria-label="Main menu">
          {!minimal && (
            <>
              <a href="#open-link" className="nav__link nav__link--hide-sm">
                Open link
              </a>
              <a href="#how-it-works" className="nav__link nav__link--hide-sm">
                How it works
              </a>
              <a href="#features" className="nav__link nav__link--hide-sm">
                Features
              </a>
            </>
          )}
          <a href={GITHUB_REPO} target="_blank" rel="noopener noreferrer" className="btn btn--ghost btn--sm" aria-label="GitHub">
            <GitHubIcon width={15} height={15} />
            <span className="nav__gh">GitHub</span>
          </a>
          <Link href="/#download" className="btn btn--primary btn--sm">
            Download
          </Link>
        </nav>
      </div>
    </header>
  )
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer__inner">
        <span>
          © {new Date().getFullYear()} DiscordStorage · GPL-3.0 open source. Not affiliated with Discord.
        </span>
        <div className="footer__links">
          <a href={GITHUB_REPO} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a href={GITHUB_RELEASES} target="_blank" rel="noopener noreferrer">
            Releases
          </a>
          <a href="https://keremkk.com.tr" target="_blank" rel="noopener noreferrer">
            Kerem Kuyucu
          </a>
        </div>
      </div>
    </footer>
  )
}
