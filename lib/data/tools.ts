import { createClient } from "@/lib/supabase/server"
import type { Tool } from "@/lib/types"

export async function getAllTools(): Promise<Tool[]> {
  const supabase = await createClient()

  const { data, error } = await supabase.from("tools").select("*").order("created_at", { ascending: false })

  if (error) {
    console.error("Error fetching tools:", error)
    return []
  }

  return data || []
}

export async function getFeaturedTools(): Promise<Tool[]> {
  const supabase = await createClient()

  const { data, error } = await supabase
    .from("tools")
    .select("*")
    .eq("featured", true)
    .order("created_at", { ascending: false })

  if (error) {
    console.error("Error fetching featured tools:", error)
    return []
  }

  return data || []
}

export async function getToolsByCategory(category: string): Promise<Tool[]> {
  const supabase = await createClient()

  const { data, error } = await supabase
    .from("tools")
    .select("*")
    .eq("category", category)
    .order("created_at", { ascending: false })

  if (error) {
    console.error("Error fetching tools by category:", error)
    return []
  }

  return data || []
}

export async function getToolCategories(): Promise<string[]> {
  const supabase = await createClient()

  const { data, error } = await supabase.from("tools").select("category").not("category", "is", null)

  if (error) {
    console.error("Error fetching tool categories:", error)
    return []
  }

  // Extract unique categories
  const categories = [...new Set(data?.map((item) => item.category).filter(Boolean))] as string[]
  return categories.sort()
}
