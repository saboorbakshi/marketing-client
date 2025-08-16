"use client"

import { useQuery } from "@tanstack/react-query"

export type MessagesQueries = {
    sentiment: string
    numOfLines: number
}

export function useMessages(sentiment: string, numOfLines: string) {
    return useQuery<MessagesQueries>({
      queryKey: ["messages", sentiment, numOfLines],
      queryFn: async () => {
        const res = await fetch(`http://127.0.0.1:8000/fake-text-video/messages`)
        if (!res.ok) throw new Error("Failed to fetch repo")
        return res.json()
      },
      enabled: false,
    })
}
