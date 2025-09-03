import { useQuery, keepPreviousData } from "@tanstack/react-query"
import { request } from "@/lib/request"

export type ProgressResp =
  | { type: "progress", progress: number }
  | { type: "done", url: string, size: number }
  | { type: "error", message: string }

export function useRenderProgress(
  bucketName: string | null,
  renderId: string | null
) {
  return useQuery<ProgressResp>({
    queryKey: ["render-progress", bucketName, renderId],
    enabled: Boolean(bucketName && renderId),
    queryFn: () =>
      request<ProgressResp>("/api/progress", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ bucketName, id: renderId }),
      }),
    refetchInterval: (query) =>
      query.state.data?.type === "progress" ? 1500 : false,
    placeholderData: keepPreviousData,
    staleTime: Infinity,
  })
}
