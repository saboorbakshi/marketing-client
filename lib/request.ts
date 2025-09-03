export const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL

export async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const url = path.startsWith("/api") ? path : `${BASE_URL}${path}`
  const res = await fetch(url, options)
  if (!res.ok) {
    const ct = res.headers.get("content-type") || ""
    const body = ct.includes("application/json") ? await res.json().catch(() => ({})) : await res.text().catch(() => "")
    throw new Error(`HTTP ${res.status} ${res.statusText} ${typeof body === "string" ? body : JSON.stringify(body)}`)
  }
  return res.json() as Promise<T>
}
