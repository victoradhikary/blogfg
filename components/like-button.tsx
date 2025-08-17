"use client"

import { useState, useTransition } from "react"
import { Heart } from "lucide-react"
import { createClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"

interface LikeButtonProps {
  postId: string
  initialLikesCount: number
  initialIsLiked: boolean
  userId?: string
}

export default function LikeButton({ postId, initialLikesCount, initialIsLiked, userId }: LikeButtonProps) {
  const [likesCount, setLikesCount] = useState(initialLikesCount)
  const [isLiked, setIsLiked] = useState(initialIsLiked)
  const [isPending, startTransition] = useTransition()
  const router = useRouter()
  const supabase = createClient()

  const handleLike = async () => {
    if (!userId) {
      router.push("/auth/login")
      return
    }

    startTransition(async () => {
      try {
        if (isLiked) {
          // Unlike
          const { error } = await supabase.from("likes").delete().eq("post_id", postId).eq("user_id", userId)

          if (!error) {
            setIsLiked(false)
            setLikesCount((prev) => prev - 1)
          }
        } else {
          // Like
          const { error } = await supabase.from("likes").insert({ post_id: postId, user_id: userId })

          if (!error) {
            setIsLiked(true)
            setLikesCount((prev) => prev + 1)
          }
        }
      } catch (error) {
        console.error("Error toggling like:", error)
      }
    })
  }

  return (
    <button
      onClick={handleLike}
      disabled={isPending}
      className={`flex items-center gap-2 px-4 py-2 rounded-full border transition-all ${
        isLiked ? "bg-red-50 border-red-200 text-red-600" : "bg-gray-50 border-gray-200 text-gray-600 hover:bg-gray-100"
      } ${isPending ? "opacity-50 cursor-not-allowed" : ""}`}
    >
      <Heart className={`w-5 h-5 ${isLiked ? "fill-current" : ""}`} />
      <span className="font-medium">{likesCount}</span>
    </button>
  )
}
