"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Plus, Edit, Trash2, FileText, Search, Eye, EyeOff } from "lucide-react"
import { createClient } from "@/lib/supabase/client"
import BlogCreateForm from "@/components/blog-create-form"
import BlogEditForm from "@/components/blog-edit-form"

interface BlogPost {
  id: string
  title: string
  category: string
  created_at: string
  published: boolean
  slug: string
  description: string
}

interface AdminContentManagerProps {
  userId: string
}

export default function AdminContentManager({ userId }: AdminContentManagerProps) {
  const [posts, setPosts] = useState<BlogPost[]>([])
  const [filteredPosts, setFilteredPosts] = useState<BlogPost[]>([])
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [editingPost, setEditingPost] = useState<BlogPost | null>(null)
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [categoryFilter, setCategoryFilter] = useState("all")
  const [statusFilter, setStatusFilter] = useState("all")
  const supabase = createClient()

  useEffect(() => {
    fetchUserPosts()
  }, [userId])

  useEffect(() => {
    filterPosts()
  }, [posts, searchTerm, categoryFilter, statusFilter])

  const fetchUserPosts = async () => {
    try {
      const { data, error } = await supabase
        .from("blog_posts")
        .select("id, title, category, created_at, published, slug, description")
        .eq("created_by", userId)
        .order("created_at", { ascending: false })

      if (error) throw error
      setPosts(data || [])
    } catch (error) {
      console.error("Error fetching posts:", error)
    } finally {
      setLoading(false)
    }
  }

  const filterPosts = () => {
    let filtered = posts

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(
        (post) =>
          post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          post.description.toLowerCase().includes(searchTerm.toLowerCase()),
      )
    }

    // Category filter
    if (categoryFilter !== "all") {
      filtered = filtered.filter((post) => post.category === categoryFilter)
    }

    // Status filter
    if (statusFilter !== "all") {
      const isPublished = statusFilter === "published"
      filtered = filtered.filter((post) => post.published === isPublished)
    }

    setFilteredPosts(filtered)
  }

  const handleDeletePost = async (postId: string) => {
    if (!confirm("Are you sure you want to delete this post? This action cannot be undone.")) return

    try {
      const { error } = await supabase.from("blog_posts").delete().eq("id", postId)

      if (error) throw error
      setPosts(posts.filter((post) => post.id !== postId))
    } catch (error) {
      console.error("Error deleting post:", error)
    }
  }

  const handleTogglePublish = async (postId: string, currentStatus: boolean) => {
    try {
      const { error } = await supabase.from("blog_posts").update({ published: !currentStatus }).eq("id", postId)

      if (error) throw error

      setPosts(posts.map((post) => (post.id === postId ? { ...post, published: !currentStatus } : post)))
    } catch (error) {
      console.error("Error updating post status:", error)
    }
  }

  const handlePostCreated = () => {
    setShowCreateForm(false)
    fetchUserPosts()
  }

  const handlePostUpdated = () => {
    setEditingPost(null)
    fetchUserPosts()
  }

  if (loading) {
    return (
      <Card className="bg-white border border-gray-200 shadow-lg">
        <CardHeader>
          <CardTitle className="text-gray-900">Loading...</CardTitle>
        </CardHeader>
      </Card>
    )
  }

  if (editingPost) {
    return (
      <Card className="bg-white border border-gray-200 shadow-lg">
        <CardContent className="p-0">
          <BlogEditForm
            post={editingPost}
            onCancel={() => setEditingPost(null)}
            onSuccess={handlePostUpdated}
            userId={userId}
          />
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="bg-white border border-gray-200 shadow-lg">
      <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 border-b border-gray-100">
        <CardTitle className="text-gray-900 flex items-center gap-2">
          <FileText className="w-5 h-5" />
          Admin Content Manager
        </CardTitle>
        <CardDescription className="text-gray-600">Create and manage your blog posts</CardDescription>
      </CardHeader>
      <CardContent className="p-6">
        {!showCreateForm ? (
          <>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
              <h3 className="text-lg font-semibold text-gray-900">
                Your Posts ({filteredPosts.length}
                {posts.length !== filteredPosts.length && ` of ${posts.length}`})
              </h3>
              <Button onClick={() => setShowCreateForm(true)} className="bg-black text-white hover:bg-gray-800">
                <Plus className="w-4 h-4 mr-2" />
                Add Content
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6 p-4 bg-gray-50 rounded-lg">
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Search</label>
                <div className="relative">
                  <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <Input
                    placeholder="Search posts..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Category</label>
                <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    <SelectItem value="startup-stories">Startup Stories</SelectItem>
                    <SelectItem value="startup-news">Startup News</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Status</label>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="published">Published</SelectItem>
                    <SelectItem value="draft">Draft</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-4">
              {filteredPosts.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  <FileText className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p>
                    {posts.length === 0
                      ? "No posts created yet. Start by adding your first content!"
                      : "No posts match your current filters."}
                  </p>
                </div>
              ) : (
                filteredPosts.map((post) => (
                  <div key={post.id} className="border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                    <div className="p-4">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h4 className="font-medium text-gray-900 mb-2">{post.title}</h4>
                          <p className="text-sm text-gray-600 mb-3 line-clamp-2">{post.description}</p>
                          <div className="flex items-center gap-4 text-sm text-gray-500">
                            <span className="capitalize">{post.category.replace("-", " ")}</span>
                            <span>{new Date(post.created_at).toLocaleDateString()}</span>
                            <span
                              className={`px-2 py-1 rounded-full text-xs ${
                                post.published ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"
                              }`}
                            >
                              {post.published ? "Published" : "Draft"}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
                        <div className="flex items-center gap-2">
                          <Button variant="outline" size="sm" onClick={() => setEditingPost(post)}>
                            <Edit className="w-4 h-4 mr-1" />
                            Edit
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleTogglePublish(post.id, post.published)}
                            className={
                              post.published
                                ? "text-orange-600 hover:text-orange-700"
                                : "text-green-600 hover:text-green-700"
                            }
                          >
                            {post.published ? (
                              <>
                                <EyeOff className="w-4 h-4 mr-1" />
                                Unpublish
                              </>
                            ) : (
                              <>
                                <Eye className="w-4 h-4 mr-1" />
                                Publish
                              </>
                            )}
                          </Button>
                        </div>

                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleDeletePost(post.id)}
                          className="text-red-600 hover:text-red-700 hover:bg-red-50"
                        >
                          <Trash2 className="w-4 h-4 mr-1" />
                          Delete
                        </Button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </>
        ) : (
          <BlogCreateForm onCancel={() => setShowCreateForm(false)} onSuccess={handlePostCreated} userId={userId} />
        )}
      </CardContent>
    </Card>
  )
}
