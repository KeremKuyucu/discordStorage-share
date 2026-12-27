import { Backdrop } from "@/components/site/chrome"

export default function Loading() {
  return (
    <>
      <Backdrop />
      <div className="page center-screen">
        <div className="loader">
          <img
            src="/logo.png"
            alt=""
            width={48}
            height={48}
            style={{ borderRadius: 12, display: "block" }}
          />
        </div>
        <p style={{ color: "var(--fg-2)", fontSize: 14 }}>Yükleniyor…</p>
      </div>
    </>
  )
}
