"use client"

import { useQuery } from "@tanstack/react-query"
import { request } from "@/lib/request"
import { MessageRole } from "@/hooks/useMessages"

export type Message = {
  role: MessageRole
  text: string
}

export type AudioQuery = {
  messages: Message[]
  senderVoice: string
  receiverVoice: string
}

export type AudioResponse = {
  url: string
  durationMs: number
}

export function useAudio(query: AudioQuery) {
  return useQuery<AudioResponse[]>({
    queryKey: ["audio", query.messages, query.senderVoice, query.receiverVoice],
    queryFn: () =>
      request<AudioResponse[]>("/fake-text-video/tts/batch", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: query.messages,
          senderVoice: query.senderVoice,
          receiverVoice: query.receiverVoice
        })
      }),
    enabled: false
  })
}
