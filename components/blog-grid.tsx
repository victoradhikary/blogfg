import Link from "next/link"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { getFeaturedBlogPosts } from "@/lib/data/blog"
import { format } from "date-fns"

export async function BlogGrid() {
  const blogPosts = await getFeaturedBlogPosts()

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-black text-black mb-8">Latest Articles</h2>
        <Link href="/blog" className="text-black hover:text-gray-600 font-semibold transition-colors">
          View All →
        </Link>
      </div>
      <div className="grid gap-8">
        {blogPosts.map((post) => (
          <Card
            key={post.id}
            className="group hover:shadow-xl transition-all duration-300 hover:scale-[1.02] cursor-pointer border-0 shadow-md bg-white/80 backdrop-blur-sm"
          >
            <Link href={`/blog/${post.slug}`} className="block">
              <div className="md:flex">
                <div className="md:w-1/3">
                  <img
                    src={post.featured_image || "/placeholder.svg"}
                    alt={post.title}
                    className="w-full h-48 md:h-full object-cover rounded-t-lg md:rounded-l-lg md:rounded-t-none group-hover:brightness-110 transition-all duration-300"
                  />
                </div>
                <div className="md:w-2/3 p-6">
                  <CardHeader className="p-0 mb-4">
                    <div className="flex items-center gap-3 mb-3">
                      <Badge variant="secondary" className="bg-black text-white hover:bg-gray-800">
                        {post.category?.name || "Uncategorized"}
                      </Badge>
                      <span className="text-sm text-gray-500">{format(new Date(post.created_at), "MMM dd, yyyy")}</span>
                      <span className="text-sm text-gray-500">•</span>
                      <span className="text-sm text-gray-500">{post.read_time} min read</span>
                    </div>
                    <h3 className="text-xl font-bold text-black group-hover:text-gray-600 transition-colors leading-tight">
                      {post.title}
                    </h3>
                  </CardHeader>
                  <CardContent className="p-0">
                    <p className="text-gray-600 leading-relaxed">{post.excerpt}</p>
                    <span className="mt-4 inline-block text-black hover:text-gray-600 font-semibold transition-colors">
                      Read More →
                    </span>
                  </CardContent>
                </div>
              </div>
            </Link>
          </Card>
        ))}
      </div>
    </div>
  )
}
