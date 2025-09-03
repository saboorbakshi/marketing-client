import { NextResponse } from "next/server"
import { renderMediaOnLambda, speculateFunctionName } from "@remotion/lambda/client"
import type { AwsRegion } from "@remotion/lambda"

const REGION = "us-east-1" as AwsRegion
const SERVE_URL = "fake-text-video"
const COMPOSITION = "Main"
const CODEC = "h264"

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const {
      callout,
      calloutDurationMs,
      messages,
      highlightIndex,
      playbackRate,
      videoIndex,
      avatarSrc,
      nameIndex,
      fileName = "video.mp4"
    } = body || {}

    const result = await renderMediaOnLambda({
      region: REGION,
      functionName: speculateFunctionName({
        memorySizeInMb: 2048,
        diskSizeInMb: 2048,
        timeoutInSeconds: 300
      }),
      serveUrl: SERVE_URL,
      composition: COMPOSITION,
      codec: CODEC,
      inputProps: {
        callout,
        calloutDurationMs,
        messages,
        highlightIndex,
        playbackRate,
        videoIndex,
        avatarSrc,
        nameIndex
      },
      deleteAfter: "1-day",
      downloadBehavior: { type: "download", fileName: fileName }
    })

    // The `result` includes where the file is and IDs useful for debugging.
    return NextResponse.json(result)
    // eslint-disable-next-line
  } catch (err: any) {
    console.error("Render error:", err)
    return NextResponse.json({ error: err?.message ?? "Render failed" }, { status: 500 })
  }
}
