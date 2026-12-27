import {
  CheckCircle2,
  Eye,
  FolderTree,
  HardDrive,
  Info,
  KeyRound,
  Layers,
  Link2,
  Monitor,
  MonitorSmartphone,
  RefreshCw,
  ShieldCheck,
  Smartphone,
} from "lucide-react"
import { Backdrop, Footer, GitHubIcon, Nav } from "@/components/site/chrome"
import IdLookup from "@/components/site/id-lookup"
import { getLatestRelease, GITHUB_REPO } from "@/lib/release"

const HIGHLIGHTS = [
  { icon: Layers, title: "Resumable ~20 MB parts", text: "Interrupted uploads continue where they stopped" },
  { icon: RefreshCw, title: "Multi-device sync", text: "Changes from your PC and phone are merged" },
  { icon: ShieldCheck, title: "Token encrypted locally", text: "Windows DPAPI and Android Keystore" },
]

const STEPS = [
  {
    icon: KeyRound,
    title: "Set up with one token",
    text: (
      <>
        Paste your Discord bot token in Settings and press Connect. The app finds the{" "}
        <strong>DiscordStorage</strong> category and its two channels on your private server, or
        creates them.
      </>
    ),
    code: "#discord-storage-uploads",
  },
  {
    icon: HardDrive,
    title: "Upload in parts, verified",
    text: "Files up to 20 MB are sent in a single message; larger files are split into ~20 MB parts. Downloads are joined back together and verified with SHA-256.",
    code: "20 MB parts · SHA-256 check",
  },
  {
    icon: Link2,
    title: "Share with one link",
    text: "Press Share on a file to create a temporary link. On Android the link opens the app directly; on Windows the share page opens it with one click.",
    code: "discordstorage://<message-id>",
  },
]

const FEATURES = [
  {
    icon: FolderTree,
    title: "Virtual file system",
    text: "Create nested folders, move files by drag and drop, search across all folders and bring back removed entries with “Find missing files”.",
  },
  {
    icon: Eye,
    title: "In-app previews",
    text: "Open images up to 50 MB and text files up to 10 MB without saving them. A 500 MB local cache means opening one again does not contact Discord.",
  },
  {
    icon: RefreshCw,
    title: "Three-way device sync",
    text: "Use the same bot on several computers and phones. Folder changes made at the same time or offline are merged instead of overwriting each other.",
  },
  {
    icon: MonitorSmartphone,
    title: "Windows and Android",
    text: "An installer for Windows 10/11 that needs no administrator rights, and an APK for Android 10+ that opens share links directly.",
  },
  {
    icon: ShieldCheck,
    title: "Encrypted token, your control",
    text: "Your bot token is encrypted with DPAPI on Windows and Keystore on Android. Your files stay on the server you choose.",
  },
  {
    icon: Layers,
    title: "Transfer queue and resume",
    text: "Follow uploads, downloads and shares with speed and remaining time. Pick the same file again and an interrupted upload continues from its last part.",
  },
]

export default async function HomePage() {
  const release = await getLatestRelease()

  const downloads = (
    <>
      <a href={release.windowsUrl} className="btn btn--primary btn--lg">
        <Monitor size={18} />
        Download for Windows
      </a>
      <a href={release.androidUrl} className="btn btn--primary btn--lg">
        <Smartphone size={18} />
        Download for Android
      </a>
    </>
  )

  return (
    <>
      <Backdrop />
      <div className="page">
        <Nav version={release.version} />

        {/* ─────────────── Hero ─────────────── */}
        <section className="hero">
          <div className="wrap">
            <div className="hero__copy fade-up">
              <a href={release.pageUrl} target="_blank" rel="noopener noreferrer" className="release-pill">
                <span className="release-pill__badge">
                  {release.version ? `v${release.version}` : "New"}
                </span>
                See what&apos;s new →
              </a>

              <h1 className="hero__title">
                Turn your Discord server into a <span className="hero__accent">cloud drive</span>.
              </h1>

              <p className="hero__lead">
                DiscordStorage lets you use your own private Discord server as a familiar{" "}
                <strong>file and folder manager</strong>. It splits large files, verifies them with
                SHA-256 and shares them with a single link.
              </p>

              <div className="hero__ctas">{downloads}</div>

              <div className="hero__facts">
                <span>
                  <CheckCircle2 size={15} /> Windows 10+ and Android 10+
                </span>
                <span>
                  <CheckCircle2 size={15} /> SHA-256 verification
                </span>
                <span>
                  <CheckCircle2 size={15} /> GPL-3.0 open source
                </span>
              </div>
            </div>

            {/* Real desktop app showcase */}
            <div className="showcase fade-up">
              <div className="showcase__glow" aria-hidden="true" />
              <div className="showcase__frame">
                <img
                  src="/app-screenshot.png"
                  alt="DiscordStorage desktop app showing folders, search and the file list"
                  width={1050}
                  height={740}
                  className="showcase__img"
                />
              </div>

              <div className="showcase__strip">
                {HIGHLIGHTS.map(({ icon: Icon, title, text }) => (
                  <div className="spec-chip" key={title}>
                    <div className="spec-chip__icon">
                      <Icon size={17} />
                    </div>
                    <div>
                      <div className="spec-chip__title">{title}</div>
                      <div className="spec-chip__sub">{text}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ─────────────── Share Link Opener ─────────────── */}
        <section className="lookup-section" id="open-link">
          <div className="wrap">
            <div className="lookup">
              <div>
                <h2 className="lookup__title">Got a share link or file ID?</h2>
                <p className="lookup__desc">
                  Paste the link or message ID you received to go to its download page and open it in
                  the app.
                </p>
              </div>
              <IdLookup />
            </div>
          </div>
        </section>

        {/* ─────────────── How it works ─────────────── */}
        <section className="section" id="how-it-works">
          <div className="wrap">
            <div className="section__head">
              <span className="eyebrow">How it works</span>
              <h2 className="section__title">Set up, upload and share in three steps.</h2>
              <p className="section__lead">
                Your files are stored in private channels on your own Discord server; this site only
                handles temporary share links.
              </p>
            </div>

            <div className="steps">
              {STEPS.map(({ icon: Icon, title, text, code }, i) => (
                <article className="step" key={title}>
                  <div className="step__top">
                    <div className="step__icon">
                      <Icon size={19} />
                    </div>
                    <span className="step__num">0{i + 1}</span>
                  </div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                  <div className="step__code">{code}</div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ─────────────── Features ─────────────── */}
        <section className="section" id="features" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <div className="section__head">
              <span className="eyebrow">Features</span>
              <h2 className="section__title">Works like a real drive, on desktop and mobile.</h2>
              <p className="section__lead">
                Organize, preview and sync your files across devices without dealing with raw Discord
                messages.
              </p>
            </div>

            <div className="features">
              {FEATURES.map(({ icon: Icon, title, text }) => (
                <article className="feature" key={title}>
                  <div className="feature__head">
                    <div className="feature__icon">
                      <Icon size={18} />
                    </div>
                    <h3>{title}</h3>
                  </div>
                  <p>{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ─────────────── CTA & Honest Disclaimer ─────────────── */}
        <section className="section" id="download" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <div className="cta-box">
              <span className="eyebrow">{release.version ? `v${release.version}` : "Download"}</span>
              <h2 className="section__title">Ready to try it?</h2>
              <p className="section__lead" style={{ maxWidth: 480, margin: "12px auto 0" }}>
                Free and open source. Smaller APKs for specific devices are on the{" "}
                <a href={release.pageUrl} target="_blank" rel="noopener noreferrer" className="text-link">
                  release page
                </a>
                .
              </p>

              <div className="cta-box__platforms">
                {downloads}
                <a
                  href={GITHUB_REPO}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--secondary btn--lg"
                >
                  <GitHubIcon width={17} height={17} />
                  View Source
                </a>
              </div>
            </div>

            <div className="disclaimer">
              <Info size={16} />
              <p>
                <strong>Experimental, open source project:</strong> Discord is a real-time
                communication platform, not an official cloud storage service. Keep a separate backup
                of critical, confidential or irreplaceable files. The Discord CDN links behind a share
                link expire after about 24 hours.
              </p>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </>
  )
}
