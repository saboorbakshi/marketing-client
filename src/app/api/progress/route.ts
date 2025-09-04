import { NextResponse } from "next/server"
import {
  getRenderProgress,
  type AwsRegion,
  speculateFunctionName
} from "@remotion/lambda/client"

const REGION = "us-east-1" as AwsRegion

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const { bucketName, id: renderId } = body

    const renderProgress = await getRenderProgress({
      bucketName,
      functionName: speculateFunctionName({
        memorySizeInMb: 2048,
        diskSizeInMb: 2048,
        timeoutInSeconds: 300
      }),
      region: REGION,
      renderId
    })

    // Error case
    if (renderProgress.fatalErrorEncountered) {
      return NextResponse.json({
        type: "error",
        message: renderProgress.errors?.[0]?.message ?? "Unknown error"
      })
    }

    // Done case
    if (renderProgress.done) {
      return NextResponse.json({
        type: "done",
        url: renderProgress.outputFile as string,
        size: renderProgress.outputSizeInBytes as number
      })
    }

    // Progress case
    return NextResponse.json({
      type: "progress",
      progress: Math.max(0.03, renderProgress.overallProgress)
    })
    // eslint-disable-next-line
  } catch (err: any) {
    console.error("Progress route error:", err)
    return NextResponse.json(
      { type: "error", message: err?.message ?? "Unexpected error" },
      { status: 500 }
    )
  }
}
