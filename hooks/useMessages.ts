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
  sentiment?: string
  numMessages?: number
}

export type MessagesResponse = {
  messages: MultilingualMessage[]
  highlightIndex: number
}

export function useMessages(query: MessagesQuery) {
  const params = new URLSearchParams()

  if (query.sentiment) {
    params.set("sentiment", query.sentiment)
  }

  if (query.numMessages) {
    params.set("num_messages", String(query.numMessages))
  }

  let URL = "/fake-text-video/messages"
  const queryString = params.toString()
  if (queryString) {
    URL += `?${queryString}`
  }

  return useQuery<MessagesResponse>({
    queryKey: ["messages", query.sentiment, query.numMessages],
    queryFn: () => request<MessagesResponse>(URL),
    enabled: false
  })
}
