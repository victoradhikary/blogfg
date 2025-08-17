"use client"

import { createClient } from "@/lib/supabase/client"
import type { SearchResult } from "@/lib/types"

export async function searchContent(query: string): Promise<SearchResult[]> {
  if (!query.trim()) return []

  const supabase = createClient()
  const searchTerm = `%${query.toLowerCase()}%`

  // Search blog posts
  const { data: blogPosts, error: blogError } = await supabase
    .from("blog_posts")
    .select(`
      id,
      title,
      excerpt,
      slug,
      category:categories(name)
    `)
    .eq("published", true)
    .or(`title.ilike.${searchTerm},excerpt.ilike.${searchTerm},content.ilike.${searchTerm}`)
    .limit(10)

  // Search tools
  const { data: tools, error: toolsError } = await supabase
    .from("tools")
    .select("id, name, description, website_url, category")
    .or(`name.ilike.${searchTerm},description.ilike.${searchTerm}`)
    .limit(10)

  if (blogError) console.error("Error searching blog posts:", blogError)
  if (toolsError) console.error("Error searching tools:", toolsError)

  const results: SearchResult[] = []

  // Add blog post results
  if (blogPosts) {
    results.push(
      ...blogPosts.map((post) => ({
        id: post.id,
        title: post.title,
        excerpt: post.excerpt || "",
        type: "blog" as const,
        slug: post.slug,
        category: post.category?.name,
      })),
    )
  }

  // Add tool results
  if (tools) {
    results.push(
      ...tools.map((tool) => ({
        id: tool.id,
        title: tool.name,
        excerpt: tool.description,
        type: "tool" as const,
        url: tool.website_url,
        category: tool.category,
      })),
    )
  }

  return results
}
