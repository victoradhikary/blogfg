"use client"

import type React from "react"

import { useState, useTransition } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { createClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"
import { format } from "date-fns"
import { MessageCircle, Send } from "lucide-react"

interface Comment {
  id: string
  content: string
  created_at: string
  updated_at: string
  profiles: {
    id: string
    full_name: string
    avatar_url: string
  } | null
}

interface CommentSectionProps {
  postId: string
  initialComments: Comment[]
  userId?: string
  userProfile?: {
    full_name: string
    avatar_url: string
  }
}

export default function CommentSection({ postId, initialComments, userId, userProfile }: CommentSectionProps) {
  const [comments, setComments] = useState(initialComments)
  const [newComment, setNewComment] = useState("")
  const [isPending, startTransition] = useTransition()
  const router = useRouter()
  const supabase = createClient()

  const handleSubmitComment = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!userId) {
      router.push("/auth/login")
      return
    }

    if (!newComment.trim()) return

    startTransition(async () => {
      try {
        const { data, error } = await supabase
          .from("comments")
          .insert({
            post_id: postId,
            user_id: userId,
            content: newComment.trim(),
          })
          .select(`
            id,
            content,
            created_at,
            updated_at,
            profiles:user_id (
              id,
              full_name,
              avatar_url
            )
          `)
          .single()

        if (!error && data) {
          setComments((prev) => [...prev, data])
          setNewComment("")
        }
      } catch (error) {
        console.error("Error posting comment:", error)
      }
    })
  }

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
  }

  return (
    <div className="mt-12 pt-8 border-t border-gray-200">
      <div className="flex items-center gap-2 mb-6">
        <MessageCircle className="w-5 h-5 text-gray-600" />
        <h3 className="text-lg font-bold text-black">Comments ({comments.length})</h3>
      </div>

      {/* Comment Form */}
      {userId ? (
        <form onSubmit={handleSubmitComment} className="mb-8">
          <div className="flex gap-3">
            <Avatar className="h-10 w-10 flex-shrink-0">
              <AvatarImage src={userProfile?.avatar_url || "/placeholder.svg"} alt={userProfile?.full_name || "User"} />
              <AvatarFallback className="bg-gray-200 text-gray-600">
                {getInitials(userProfile?.full_name || "U")}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <Textarea
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="Write a comment..."
                className="min-h-[80px] resize-none border-gray-200 focus:border-black"
                disabled={isPending}
              />
              <div className="flex justify-end mt-2">
                <Button
                  type="submit"
                  disabled={!newComment.trim() || isPending}
                  className="bg-black text-white hover:bg-gray-800"
                >
                  <Send className="w-4 h-4 mr-2" />
                  {isPending ? "Posting..." : "Post Comment"}
                </Button>
              </div>
            </div>
          </div>
        </form>
      ) : (
        <div className="mb-8 p-4 bg-gray-50 rounded-lg text-center">
          <p className="text-gray-600 mb-3">Join the conversation</p>
          <Button onClick={() => router.push("/auth/login")} className="bg-black text-white hover:bg-gray-800">
            Sign in to comment
          </Button>
        </div>
      )}

      {/* Comments List */}
      <div className="space-y-6">
        {comments.map((comment) => (
          <div key={comment.id} className="flex gap-3">
            <Avatar className="h-10 w-10 flex-shrink-0">
              <AvatarImage
                src={comment.profiles?.avatar_url || "/placeholder.svg"}
                alt={comment.profiles?.full_name || "User"}
              />
              <AvatarFallback className="bg-gray-200 text-gray-600">
                {getInitials(comment.profiles?.full_name || "U")}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <span className="font-medium text-black">{comment.profiles?.full_name || "Anonymous"}</span>
                  <span className="text-sm text-gray-500">
                    {format(new Date(comment.created_at), "MMM dd, yyyy 'at' h:mm a")}
                  </span>
                </div>
                <p className="text-gray-700 leading-relaxed">{comment.content}</p>
              </div>
            </div>
          </div>
        ))}

        {comments.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            <MessageCircle className="w-12 h-12 mx-auto mb-3 opacity-50" />
            <p>No comments yet. Be the first to share your thoughts!</p>
          </div>
        )}
      </div>
    </div>
  )
}
