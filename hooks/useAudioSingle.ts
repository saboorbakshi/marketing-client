"use client"

import { useQuery } from "@tanstack/react-query"
import { request } from "@/lib/request"

export type AudioQuery = {
  text: string
  voice: string
}

export type AudioResponse = {
  url: string
  durationMs: number
}

export function useAudioSingle(query: AudioQuery) {
  return useQuery<AudioResponse>({
    queryKey: ["audio", query.text, query.voice],
    queryFn: () =>
      request<AudioResponse>("/fake-text-video/tts/single", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: query.text,
          voice: query.voice
        })
      }),
    enabled: false
  })
}
