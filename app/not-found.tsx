import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Backdrop, Footer, Nav } from "@/components/site/chrome"
import { getLatestRelease } from "@/lib/release"

export default async function NotFound() {
  const { version } = await getLatestRelease()

  return (
    <>
      <Backdrop />
      <div className="page">
        <Nav minimal version={version} />
        <main className="center-screen" style={{ minHeight: "auto", padding: "64px 20px" }}>
          <div className="big-code">404</div>
          <div>
            <h1 className="section__title" style={{ fontSize: "clamp(1.4rem, 4vw, 1.85rem)" }}>
              This share link is not valid
            </h1>
            <p className="section__lead" style={{ maxWidth: 420, margin: "10px auto 0", fontSize: 15 }}>
              The link may be incomplete or copied incorrectly. Ask the sender to send it again.
            </p>
          </div>
          <Link href="/" className="btn btn--secondary">
            <ArrowLeft size={16} />
            Back to home
          </Link>
        </main>
        <Footer />
      </div>
    </>
  )
}
