"use client"

import { useState, useEffect } from "react"
import { useStartRender, StartRenderBody } from "./useStartRender"
import { useRenderProgress } from "./useRenderProgress"

export function useRenderVideo() {
  const [bucketName, setBucket] = useState<string | null>(null)
  const [renderId, setId] = useState<string | null>(null)

  const start = useStartRender()
  const progress = useRenderProgress(bucketName, renderId)

  async function kickOff(body: StartRenderBody) {
    const res = await start.mutateAsync(body)
    setBucket(res.bucketName)
    setId(res.renderId)
    console.log(res.bucketName)
    console.log(res.renderId)
  }

  useEffect(() => {
    if (progress.data?.type === "done" || progress.data?.type === "error") {
      setBucket(null)
      setId(null);
    }
  }, [progress.data])

  return {
    start: kickOff,
    starting: start.isPending,
    bucketName,
    renderId,
    progress: progress.data,
    isPolling: progress.isFetching && progress.data?.type === "progress",
    error:
      start.error?.message ??
      (progress.data?.type === "error" ? progress.data.message : undefined),
  }
}
