"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Upload, Save, X, ImageIcon } from "lucide-react"
import { createClient } from "@/lib/supabase/client"

interface BlogPost {
  id: string
  title: string
  category: string
  description: string
  content: string
  image_url: string | null
  published: boolean
  slug: string
}

interface BlogEditFormProps {
  post: BlogPost
  onCancel: () => void
  onSuccess: () => void
  userId: string
}

export default function BlogEditForm({ post, onCancel, onSuccess, userId }: BlogEditFormProps) {
  const [formData, setFormData] = useState({
    title: post.title,
    description: post.description,
    content: post.content,
    category: post.category,
    published: post.published,
  })
  const [thumbnail, setThumbnail] = useState<File | null>(null)
  const [thumbnailPreview, setThumbnailPreview] = useState<string>(post.image_url || "")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const supabase = createClient()

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleThumbnailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        setError("Image size must be less than 5MB")
        return
      }

      setThumbnail(file)
      const reader = new FileReader()
      reader.onload = (e) => {
        setThumbnailPreview(e.target?.result as string)
      }
      reader.readAsDataURL(file)
      setError("")
    }
  }

  const uploadThumbnail = async (): Promise<string | null> => {
    if (!thumbnail) return null

    const fileExt = thumbnail.name.split(".").pop()
    const fileName = `${Date.now()}-${Math.random().toString(36).substring(2)}.${fileExt}`
    const filePath = `blog-thumbnails/${fileName}`

    const { error: uploadError } = await supabase.storage.from("avatars").upload(filePath, thumbnail)

    if (uploadError) {
      throw new Error(`Upload failed: ${uploadError.message}`)
    }

    const { data } = supabase.storage.from("avatars").getPublicUrl(filePath)
    return data.publicUrl
  }

  const generateSlug = (title: string): string => {
    return title
      .toLowerCase()
      .replace(/[^a-z0-9 -]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-")
      .trim()
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")

    try {
      if (!formData.title || !formData.description || !formData.content || !formData.category) {
        throw new Error("Please fill in all required fields")
      }

      let thumbnailUrl = post.image_url
      if (thumbnail) {
        thumbnailUrl = await uploadThumbnail()
      }

      const slug = generateSlug(formData.title)
      const { error: updateError } = await supabase
        .from("blog_posts")
        .update({
          title: formData.title,
          slug,
          description: formData.description,
          content: formData.content,
          category: formData.category,
          image_url: thumbnailUrl,
          published: formData.published,
          updated_at: new Date().toISOString(),
        })
        .eq("id", post.id)

      if (updateError) throw updateError

      onSuccess()
    } catch (err: any) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Card className="bg-white border border-gray-200">
      <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 border-b border-gray-100">
        <CardTitle className="text-gray-900 flex items-center justify-between">
          Edit Blog Post
          <Button variant="ghost" size="sm" onClick={onCancel}>
            <X className="w-4 h-4" />
          </Button>
        </CardTitle>
      </CardHeader>
      <CardContent className="p-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          {error && <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">{error}</div>}

          {/* Title */}
          <div className="space-y-2">
            <Label htmlFor="title" className="text-gray-700 font-medium">
              Blog Title *
            </Label>
            <Input
              id="title"
              value={formData.title}
              onChange={(e) => handleInputChange("title", e.target.value)}
              placeholder="Enter an engaging title for your blog post"
              className="border-gray-300 focus:border-blue-500"
              required
            />
          </div>

          {/* Category */}
          <div className="space-y-2">
            <Label htmlFor="category" className="text-gray-700 font-medium">
              Category *
            </Label>
            <Select value={formData.category} onValueChange={(value) => handleInputChange("category", value)}>
              <SelectTrigger className="border-gray-300 focus:border-blue-500">
                <SelectValue placeholder="Select a category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="startup-stories">Startup Stories</SelectItem>
                <SelectItem value="startup-news">Startup News</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Label htmlFor="description" className="text-gray-700 font-medium">
              Description *
            </Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => handleInputChange("description", e.target.value)}
              placeholder="Write a brief description that will appear in previews"
              className="border-gray-300 focus:border-blue-500 min-h-[80px]"
              required
            />
          </div>

          {/* Thumbnail Upload */}
          <div className="space-y-2">
            <Label htmlFor="thumbnail" className="text-gray-700 font-medium">
              Thumbnail Image
            </Label>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-400 transition-colors">
              {thumbnailPreview ? (
                <div className="space-y-4">
                  <img
                    src={thumbnailPreview || "/placeholder.svg"}
                    alt="Thumbnail preview"
                    className="max-w-full h-48 object-cover mx-auto rounded-lg"
                  />
                  <div className="flex gap-2 justify-center">
                    <Label htmlFor="thumbnail-input" className="cursor-pointer">
                      <Button type="button" variant="outline" asChild>
                        <span>Change Image</span>
                      </Button>
                    </Label>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => {
                        setThumbnail(null)
                        setThumbnailPreview("")
                      }}
                    >
                      Remove Image
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <ImageIcon className="w-12 h-12 mx-auto text-gray-400" />
                  <div>
                    <Label htmlFor="thumbnail-input" className="cursor-pointer">
                      <span className="text-blue-600 hover:text-blue-700 font-medium">Click to upload</span>
                      <span className="text-gray-500"> or drag and drop</span>
                    </Label>
                    <p className="text-sm text-gray-500 mt-1">PNG, JPG up to 5MB</p>
                  </div>
                </div>
              )}
              <input
                id="thumbnail-input"
                type="file"
                accept="image/*"
                onChange={handleThumbnailChange}
                className="hidden"
              />
            </div>
          </div>

          {/* Enhanced Content Editor */}
          <div className="space-y-2">
            <Label htmlFor="content" className="text-gray-700 font-medium">
              Content * (Rich Markdown Editor)
            </Label>
            <div className="border border-gray-300 rounded-lg overflow-hidden focus-within:border-blue-500">
              {/* Toolbar */}
              <div className="bg-gray-50 border-b border-gray-200 p-2 flex items-center gap-2 text-sm">
                <span className="text-gray-600 font-medium">Markdown Toolbar:</span>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    const textarea = document.getElementById("content") as HTMLTextAreaElement
                    const start = textarea.selectionStart
                    const end = textarea.selectionEnd
                    const selectedText = textarea.value.substring(start, end)
                    const newText = `**${selectedText}**`
                    const newValue = textarea.value.substring(0, start) + newText + textarea.value.substring(end)
                    handleInputChange("content", newValue)
                    setTimeout(() => {
                      textarea.focus()
                      textarea.setSelectionRange(start + 2, start + 2 + selectedText.length)
                    }, 0)
                  }}
                  className="text-xs px-2 py-1 h-auto"
                >
                  <strong>B</strong>
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    const textarea = document.getElementById("content") as HTMLTextAreaElement
                    const start = textarea.selectionStart
                    const end = textarea.selectionEnd
                    const selectedText = textarea.value.substring(start, end)
                    const newText = `*${selectedText}*`
                    const newValue = textarea.value.substring(0, start) + newText + textarea.value.substring(end)
                    handleInputChange("content", newValue)
                    setTimeout(() => {
                      textarea.focus()
                      textarea.setSelectionRange(start + 1, start + 1 + selectedText.length)
                    }, 0)
                  }}
                  className="text-xs px-2 py-1 h-auto italic"
                >
                  I
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    const textarea = document.getElementById("content") as HTMLTextAreaElement
                    const start = textarea.selectionStart
                    const newText = "\n## Heading\n"
                    const newValue = textarea.value.substring(0, start) + newText + textarea.value.substring(start)
                    handleInputChange("content", newValue)
                    setTimeout(() => {
                      textarea.focus()
                      textarea.setSelectionRange(start + 4, start + 11)
                    }, 0)
                  }}
                  className="text-xs px-2 py-1 h-auto"
                >
                  H2
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    const textarea = document.getElementById("content") as HTMLTextAreaElement
                    const start = textarea.selectionStart
                    const newText = "\n- List item\n"
                    const newValue = textarea.value.substring(0, start) + newText + textarea.value.substring(start)
                    handleInputChange("content", newValue)
                    setTimeout(() => {
                      textarea.focus()
                      textarea.setSelectionRange(start + 3, start + 12)
                    }, 0)
                  }}
                  className="text-xs px-2 py-1 h-auto"
                >
                  List
                </Button>
              </div>

              <Textarea
                id="content"
                value={formData.content}
                onChange={(e) => handleInputChange("content", e.target.value)}
                placeholder="Write your blog content here using markdown...

# Main Heading
## Sub Heading
**Bold text** and *italic text*
- Bullet points
1. Numbered lists
[Link text](URL)
> Blockquotes
`code snippets`

Start writing your amazing content..."
                className="border-0 focus:ring-0 min-h-[400px] font-mono text-sm resize-none"
                required
              />
            </div>
            <div className="flex justify-between text-xs text-gray-500">
              <span>Use the toolbar buttons or type markdown syntax directly</span>
              <span>{formData.content.length} characters</span>
            </div>
          </div>

          {/* Publish Option */}
          <div className="flex items-center space-x-2">
            <input
              type="checkbox"
              id="published"
              checked={formData.published}
              onChange={(e) => handleInputChange("published", e.target.checked)}
              className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
            />
            <Label htmlFor="published" className="text-gray-700">
              Published (uncheck to save as draft)
            </Label>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
            <Button type="button" variant="outline" onClick={onCancel}>
              Cancel
            </Button>
            <Button type="submit" disabled={loading} className="bg-black text-white hover:bg-gray-800">
              {loading ? (
                <>
                  <Upload className="w-4 h-4 mr-2 animate-spin" />
                  Updating...
                </>
              ) : (
                <>
                  <Save className="w-4 h-4 mr-2" />
                  Update Post
                </>
              )}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
