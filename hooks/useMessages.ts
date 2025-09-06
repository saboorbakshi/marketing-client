"use client"

import { useQuery } from "@tanstack/react-query"
import { request } from "@/lib/request"

export enum MessageRole {
  Sender = "sender",
  Receiver = "receiver"
}

export type MultilingualMessage = {
  role: MessageRole
  en: string
  ar: string
}

export type MessagesQuery = {
  sentiment: string
  numMessages: number
  userPrompt: string
  systemPrompt: string
}

export type MessagesResponse = {
  messages: MultilingualMessage[]
  highlightIndex: number
}

export function useMessages(query: MessagesQuery) {
  return useQuery<MessagesResponse>({
    queryKey: ["messages", query.sentiment, query.numMessages, query.systemPrompt, query.userPrompt],
    queryFn: () =>
      request<MessagesResponse>("/fake-text-video/messages", {
        method: "POST",
        body: JSON.stringify(query),
        headers: {
          "Content-Type": "application/json",
        },
      }),
    enabled: false,
  })
}
