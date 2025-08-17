import { BlogHeader } from "@/components/blog-header"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { getAllCategories, getBlogPostsByCategory, getCategoryBySlug } from "@/lib/data/blog"
import { format } from "date-fns"
import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"

type Props = {
  params: { category: string }
}

export async function generateStaticParams() {
  const categories = await getAllCategories()
  return categories.map((category) => ({
    category: category.slug,
  }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const category = await getCategoryBySlug(params.category)

  if (!category) {
    return {
      title: "Category Not Found",
    }
  }

  return {
    title: `${category.name} | Founders Gang Blog`,
    description: category.description || `Browse all ${category.name.toLowerCase()} articles`,
    openGraph: {
      title: `${category.name} | Founders Gang Blog`,
      description: category.description || `Browse all ${category.name.toLowerCase()} articles`,
      type: "website",
      url: `${process.env.NEXT_PUBLIC_BASE_URL}/category/${params.category}`,
    },
    twitter: {
      card: "summary_large_image",
      title: `${category.name} | Founders Gang Blog`,
      description: category.description || `Browse all ${category.name.toLowerCase()} articles`,
    },
  }
}

export default async function CategoryPage({ params }: Props) {
  const category = await getCategoryBySlug(params.category)
  const posts = await getBlogPostsByCategory(params.category)

  if (!category) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-background">
      <BlogHeader />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 font-heading">{category.name}</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {category.description || `Browse all ${category.name.toLowerCase()} articles`}
          </p>
        </div>

        <div className="space-y-8">
          {posts.length > 0 ? (
            <div className="grid gap-8">
              {posts.map((post) => (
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
                            <span className="text-sm text-gray-500">
                              {format(new Date(post.created_at), "MMM dd, yyyy")}
                            </span>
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
          ) : (
            <div className="text-center py-12">
              <h3 className="text-xl font-semibold text-foreground mb-2">No posts found</h3>
              <p className="text-muted-foreground">There are no posts in this category yet.</p>
              <Link href="/blog" className="mt-4 inline-block text-primary hover:underline font-medium">
                Browse all posts →
              </Link>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
