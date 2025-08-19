"use client"

import { useQuery } from "@tanstack/react-query"
import { request } from "@/lib/request"

export type MultilingualMessage = {
  role: 'sender' | 'receiver'
  en: string
  ar: string
}

export type MessagesQuery = {
  sentiment?: string
  numMessages?: number
}

export type MessagesResponse = {
  messages: MultilingualMessage[]
  highlightIndex: number
}

export function useMessages(query: MessagesQuery) {
  return useQuery<MessagesResponse>({
    queryKey: ["messages", query.sentiment, query.numMessages],
    queryFn: () => request<MessagesResponse>('/fake-text-video/messages'),
    enabled: false,
  })
}
