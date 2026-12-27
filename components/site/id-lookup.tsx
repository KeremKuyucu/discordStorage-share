"use client"

import { useState, type FormEvent } from "react"
import { useRouter } from "next/navigation"
import { ArrowRight } from "lucide-react"

/** Ham Discord mesaj ID'si veya sonu ID ile biten paylaşım linkini ayıklar. */
function extractId(input: string): string | null {
  const trimmed = input.trim()
  if (!trimmed) return null
  const match = trimmed.match(/(\d{15,22})(?!.*\d{15,22})/)
  return match ? match[1] : null
}

export default function IdLookup() {
  const router = useRouter()
  const [value, setValue] = useState("")
  const [error, setError] = useState(false)

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    const id = extractId(value)
    if (!id) {
      setError(true)
      return
    }
    router.push(`/${id}`)
  }

  return (
    <form className="lookup__form" onSubmit={onSubmit} noValidate>
      <div className="lookup__field">
        <input
          className="lookup__input"
          value={value}
          onChange={(e) => {
            setValue(e.target.value)
            if (error) setError(false)
          }}
          placeholder="Paylaşım linki veya 17–20 haneli dosya ID'si"
          aria-label="Paylaşım linki veya dosya ID'si"
          inputMode="url"
          autoComplete="off"
          spellCheck={false}
        />
        <button type="submit" className="btn btn--primary" style={{ height: 40, padding: "0 16px" }}>
          Aç
          <ArrowRight size={15} />
        </button>
      </div>
      <p className={`lookup__hint ${error ? "lookup__hint--error" : ""}`} role={error ? "alert" : undefined}>
        {error
          ? "Geçerli bir paylaşım linki veya mesaj ID'si bulunamadı."
          : "Örn. 1364928174629183512 veya discordstorage-share.vercel.app/..."}
      </p>
    </form>
  )
}
