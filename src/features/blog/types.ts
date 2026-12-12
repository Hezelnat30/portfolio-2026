// Mirrors the expected API contract (snake_case, fixed envelope).
export type ApiResponse<T> =
  | { success: true; message: string; data: T }
  | { success: false; message: string; data: null }

export type Post = {
  id: string
  slug: string
  title: string
  excerpt: string
  cover_url: string | null
  content: string // sanitized HTML from the dashboard RTE
  reading_time: number // minutes, computed by the server
  created_at: string // ISO, used as publish date
  updated_at: string
}

export type PostSummary = Omit<Post, 'content'>

export type Paginated<T> = {
  items: T[]
  meta: { page: number; limit: number; total: number; total_pages: number }
}
