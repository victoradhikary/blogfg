import { supabaseStatic } from "@/lib/supabase/static"
import type { BlogPost, Category } from "@/lib/types"

export async function getAllBlogPosts(): Promise<BlogPost[]> {
  const { data, error } = await supabaseStatic
    .from("blog_posts")
    .select("*")
    .eq("published", true)
    .order("created_at", { ascending: false })

  if (error) {
    console.error("Error fetching blog posts:", error)
    return []
  }

  const postsWithCategory = await Promise.all(
    (data || []).map(async (post) => {
      const { data: categoryData } = await supabaseStatic
        .from("categories")
        .select("*")
        .eq("id", post.category_id)
        .single()

      return {
        ...post,
        category: categoryData,
      }
    }),
  )

  return postsWithCategory
}

export async function getFeaturedBlogPosts(): Promise<BlogPost[]> {
  const { data, error } = await supabaseStatic
    .from("blog_posts")
    .select("*")
    .eq("published", true)
    .eq("featured", true)
    .order("created_at", { ascending: false })
    .limit(3)

  if (error) {
    console.error("Error fetching featured blog posts:", error)
    return []
  }

  const postsWithCategory = await Promise.all(
    (data || []).map(async (post) => {
      const { data: categoryData } = await supabaseStatic
        .from("categories")
        .select("*")
        .eq("id", post.category_id)
        .single()

      return {
        ...post,
        category: categoryData,
      }
    }),
  )

  return postsWithCategory
}

export async function getBlogPostBySlug(slug: string): Promise<BlogPost | null> {
  const { data, error } = await supabaseStatic
    .from("blog_posts")
    .select("*")
    .eq("slug", slug)
    .eq("published", true)
    .single()

  if (error) {
    console.error("Error fetching blog post:", error)
    return null
  }

  const { data: categoryData } = await supabaseStatic
    .from("categories")
    .select("*")
    .eq("id", data.category_id)
    .single()

  return {
    ...data,
    category: categoryData,
  }
}

export async function getBlogPostsByCategory(categorySlug: string): Promise<BlogPost[]> {
  const { data: category, error: categoryError } = await supabaseStatic
    .from("categories")
    .select("id")
    .eq("slug", categorySlug)
    .single()

  if (categoryError || !category) {
    console.error("Error fetching category:", categoryError)
    return []
  }

  const { data, error } = await supabaseStatic
    .from("blog_posts")
    .select("*")
    .eq("published", true)
    .eq("category_id", category.id)
    .order("created_at", { ascending: false })

  if (error) {
    console.error("Error fetching blog posts by category:", error)
    return []
  }

  const postsWithCategory = await Promise.all(
    (data || []).map(async (post) => {
      const { data: categoryData } = await supabaseStatic
        .from("categories")
        .select("*")
        .eq("id", post.category_id)
        .single()

      return {
        ...post,
        category: categoryData,
      }
    }),
  )

  return postsWithCategory
}

export async function getAllCategories(): Promise<Category[]> {
  const { data, error } = await supabaseStatic
    .from("categories")
    .select("*")
    .order("name")

  if (error) {
    console.error("Error fetching categories:", error)
    return []
  }

  return data || []
}

export async function getCategoryBySlug(slug: string): Promise<Category | null> {
  const { data, error } = await supabaseStatic
    .from("categories")
    .select("*")
    .eq("slug", slug)
    .single()

  if (error) {
    console.error("Error fetching category:", error)
    return null
  }

  return data
}

export async function getRecentBlogPosts(limit = 5): Promise<BlogPost[]> {
  const { data, error } = await supabaseStatic
    .from("blog_posts")
    .select("*")
    .eq("published", true)
    .order("created_at", { ascending: false })
    .limit(limit)

  if (error) {
    console.error("Error fetching recent blog posts:", error)
    return []
  }

  const postsWithCategory = await Promise.all(
    (data || []).map(async (post) => {
      const { data: categoryData } = await supabaseStatic
        .from("categories")
        .select("*")
        .eq("id", post.category_id)
        .single()

      return {
        ...post,
        category: categoryData,
      }
    }),
  )

  return postsWithCategory
}
