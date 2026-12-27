import { type NextRequest, NextResponse } from "next/server"
import { uploadFileToDiscord } from "@/lib/discord"
import { MAX_FILE_SIZE_SINGLE_UPLOAD } from "@/lib/constants"

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData()
    const file = formData.get("file") as File | null

    if (!file) {
      return NextResponse.json({ error: "No file was sent." }, { status: 400 })
    }

    if (file.size > MAX_FILE_SIZE_SINGLE_UPLOAD) {
      return NextResponse.json(
        {
          error: `The file is too large. Maximum ${MAX_FILE_SIZE_SINGLE_UPLOAD / (1024 * 1024)} MB.`,
        },
        { status: 413 },
      )
    }

    const discordMessage = await uploadFileToDiscord(file, file.name)

    return NextResponse.json({
      message: "File uploaded.",
      fileId: discordMessage.id,
      fileName: discordMessage.attachments[0]?.filename,
      fileSize: discordMessage.attachments[0]?.size,
      fileUrl: discordMessage.attachments[0]?.url,
    })
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "The upload failed."
    console.error("Upload error:", error)
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
