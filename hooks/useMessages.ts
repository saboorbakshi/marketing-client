"use client"

import { useQuery } from "@tanstack/react-query"
import { request } from "@/lib/request"

export type MessagesQuery = {
  sentiment: string | undefined
  numOfLines: number | undefined
}

export type MessagesResponse = {
  sentiment: string
  numOfLines: number
}

export function useMessages(query: MessagesQuery) {
  return useQuery<MessagesResponse>({
    queryKey: ["messages", query.sentiment, query.numOfLines],
    queryFn: () => request<MessagesResponse>('/fake-text-video/messages'),
    enabled: false,
  })
}
