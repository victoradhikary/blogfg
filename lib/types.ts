export interface BlogPost {
  id: string
  title: string
  slug: string
  excerpt: string | null
  content: string
  featured_image: string | null
  category_id: string | null
  author: string
  published: boolean
  featured: boolean
  meta_title: string | null
  meta_description: string | null
  keywords: string[] | null
  read_time: number
  created_at: string
  updated_at: string
  category?: Category
}

export interface Category {
  id: string
  name: string
  slug: string
  description: string | null
  created_at: string
  updated_at: string
}

export interface Tool {
  id: string
  name: string
  description: string
  thumbnail: string | null
  website_url: string
  category: string | null
  featured: boolean
  created_at: string
  updated_at: string
}

export interface SearchResult {
  id: string
  title: string
  excerpt: string
  type: "blog" | "tool"
  slug?: string
  url?: string
  category?: string
}
