import { useMutation } from "@tanstack/react-query"
import { request } from "@/lib/request"
import { MessageRole } from "./useMessages"

export type StartRenderBody = {
  callout: any
  calloutDurationMs: number
  messages: {
    role: MessageRole
    text: string
    audioUrl: string
    durationInFrames: number
    hasTail: boolean
    isOnlyEmojis: boolean
  }[]
  highlightIndex: number
  playbackRate: number
  videoIndex: number
  avatarSrc: string
  nameIndex: number
  fileName?: string
}

export type StartRenderResp = {
  bucketName: string
  renderId: string
}

export function useStartRender() {
  return useMutation<StartRenderResp, Error, StartRenderBody>({
    mutationFn: (body) =>
      request<StartRenderResp>("/api/render", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      }),
  })
}
