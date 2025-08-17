import { createClient } from "@/lib/supabase/server"

export async function getLikesCount(postId: string) {
  const supabase = await createClient()

  const { count, error } = await supabase
    .from("likes")
    .select("*", { count: "exact", head: true })
    .eq("post_id", postId)

  if (error) {
    console.error("Error fetching likes count:", error)
    return 0
  }

  return count || 0
}

export async function getUserLike(postId: string, userId: string) {
  const supabase = await createClient()

  const { data, error } = await supabase.from("likes").select("id").eq("post_id", postId).eq("user_id", userId).single()

  if (error && error.code !== "PGRST116") {
    console.error("Error checking user like:", error)
    return false
  }

  return !!data
}

export async function getComments(postId: string) {
  const supabase = await createClient()

  const { data, error } = await supabase
    .from("comments")
    .select(`
      id,
      content,
      created_at,
      updated_at,
      profiles!comments_user_id_fkey (
        id,
        full_name,
        avatar_url
      )
    `)
    .eq("post_id", postId)
    .order("created_at", { ascending: true })

  if (error) {
    console.error("Error fetching comments:", error)
    return []
  }

  return data || []
}
