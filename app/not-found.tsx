import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Backdrop, Footer, Nav } from "@/components/site/chrome"

export default function NotFound() {
  return (
    <>
      <Backdrop />
      <div className="page">
        <Nav minimal />
        <main className="center-screen" style={{ minHeight: "auto", padding: "64px 20px" }}>
          <div className="big-code">404</div>
          <div>
            <h1 className="section__title" style={{ fontSize: "clamp(1.4rem, 4vw, 1.85rem)" }}>
              Bu paylaşım bağlantısı geçersiz
            </h1>
            <p className="section__lead" style={{ maxWidth: 420, margin: "10px auto 0", fontSize: 15 }}>
              Link eksik ya da hatalı kopyalanmış olabilir. Gönderen kişiden linki tekrar
              isteyebilirsin.
            </p>
          </div>
          <Link href="/" className="btn btn--secondary">
            <ArrowLeft size={16} />
            Ana sayfaya dön
          </Link>
        </main>
        <Footer />
      </div>
    </>
  )
}
