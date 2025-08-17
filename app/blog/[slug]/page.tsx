import type { Metadata } from "next"
import { notFound } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, Calendar, Clock } from "lucide-react"
import { getBlogPostBySlug, getAllBlogPosts } from "@/lib/data/blog"
import { format } from "date-fns"
import { BlogHeader } from "@/components/blog-header"
import { marked } from "marked"
import { getLikesCount, getUserLike, getComments } from "@/lib/data/interactions"
import { createClient } from "@/lib/supabase/server"
import LikeButton from "@/components/like-button"
import CommentSection from "@/components/comment-section"
import ShareButton from "@/components/share-button"

export async function generateStaticParams() {
  const posts = await getAllBlogPosts()
  return posts.map((post) => ({
    slug: post.slug,
  }))
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const post = await getBlogPostBySlug(params.slug)

  if (!post) {
    return {
      title: "Post Not Found",
    }
  }

  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://foundersgang.com"
  const postUrl = `${baseUrl}/blog/${post.slug}`
  const imageUrl = post.featured_image ? `${baseUrl}${post.featured_image}` : `${baseUrl}/placeholder.svg`

  return {
    title: post.meta_title || `${post.title} | Modern Blog`,
    description: post.meta_description || post.excerpt || "",
    keywords: post.keywords?.join(", ") || "",
    authors: [{ name: post.author }],
    openGraph: {
      title: post.title,
      description: post.meta_description || post.excerpt || "",
      url: postUrl,
      siteName: "Modern Blog",
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
      locale: "en_US",
      type: "article",
      publishedTime: post.created_at,
      authors: [post.author],
      tags: post.keywords || [],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.meta_description || post.excerpt || "",
      images: [imageUrl],
      creator: "@yourblog",
    },
    alternates: {
      canonical: postUrl,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  }
}

export default async function BlogPost({ params }: { params: { slug: string } }) {
  const post = await getBlogPostBySlug(params.slug)

  if (!post) {
    notFound()
  }

  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  let userProfile = null
  if (user) {
    const { data } = await supabase.from("profiles").select("full_name, avatar_url").eq("id", user.id).single()
    userProfile = data
  }

  // Get likes and comments data
  const [likesCount, isLiked, comments] = await Promise.all([
    getLikesCount(post.id),
    user ? getUserLike(post.id, user.id) : Promise.resolve(false),
    getComments(post.id),
  ])

  const htmlContent = marked(post.content, {
    breaks: true,
    gfm: true,
  })

  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://yourdomain.com"
  const postUrl = `${baseUrl}/blog/${post.slug}`

  return (
    <>
      <BlogHeader />

      <article className="min-h-screen bg-white">
        {/* Header */}
        <header className="border-b border-gray-200">
          <div className="max-w-4xl mx-auto px-4 py-6">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-gray-600 hover:text-black transition-colors mb-6"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </Link>

            <div className="space-y-4">
              <div className="flex items-center gap-4 text-sm text-gray-600">
                <span className="bg-black text-white px-3 py-1 rounded-full text-xs font-medium">
                  {post.category?.name || "Uncategorized"}
                </span>
                <div className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  {format(new Date(post.created_at), "MMMM dd, yyyy")}
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  {post.read_time} min read
                </div>
              </div>

              <h1 className="text-4xl md:text-5xl font-bold text-black leading-tight font-sans">{post.title}</h1>

              {post.excerpt && <p className="text-xl text-gray-600 leading-relaxed">{post.excerpt}</p>}

              <div className="flex items-center gap-3 pt-4">
                <div className="w-10 h-10 bg-black rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-sm">FG</span>
                </div>
                <div>
                  <p className="font-medium text-black">Founders Gang</p>
                  <p className="text-sm text-gray-600">Editorial Team</p>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Featured Image */}
        {post.featured_image && (
          <div className="max-w-4xl mx-auto px-4 py-8">
            <div className="relative aspect-video rounded-lg overflow-hidden bg-gray-100">
              <Image
                src={post.featured_image || "/placeholder.svg"}
                alt={post.title}
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        )}

        {/* Content */}
        <div className="max-w-3xl mx-auto px-4 pb-16">
          <div
            className="prose prose-lg max-w-none 
              prose-headings:text-black prose-headings:font-bold prose-headings:font-sans
              prose-h2:text-2xl prose-h2:mt-8 prose-h2:mb-4
              prose-h3:text-xl prose-h3:mt-6 prose-h3:mb-3
              prose-p:text-gray-700 prose-p:leading-relaxed prose-p:mb-4
              prose-a:text-black prose-a:underline hover:prose-a:no-underline
              prose-ul:my-4 prose-li:my-1 prose-ol:my-4
              prose-strong:text-black prose-strong:font-semibold
              prose-em:text-gray-700 prose-em:italic
              prose-code:bg-gray-100 prose-code:px-1 prose-code:py-0.5 prose-code:rounded prose-code:text-sm
              prose-pre:bg-gray-900 prose-pre:text-gray-100 prose-pre:rounded-lg prose-pre:p-4
              prose-blockquote:border-l-4 prose-blockquote:border-black prose-blockquote:pl-4 prose-blockquote:italic"
            dangerouslySetInnerHTML={{ __html: htmlContent }}
          />

          {/* Like and Share Buttons */}
          <div className="mt-8 pt-6 border-t border-gray-200">
            <div className="flex items-center justify-between">
              <LikeButton postId={post.id} initialLikesCount={likesCount} initialIsLiked={isLiked} userId={user?.id} />
              <ShareButton title={post.title} url={postUrl} description={post.excerpt || post.meta_description} />
            </div>
          </div>

          {/* Tags */}
          {post.keywords && post.keywords.length > 0 && (
            <div className="mt-8 pt-6 border-t border-gray-200">
              <h3 className="text-lg font-bold text-black mb-4">Tags</h3>
              <div className="flex flex-wrap gap-2">
                {post.keywords.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm hover:bg-gray-200 transition-colors"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Comment Section */}
          <CommentSection postId={post.id} initialComments={comments} userId={user?.id} userProfile={userProfile} />
        </div>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "BlogPosting",
              headline: post.title,
              description: post.meta_description || post.excerpt || "",
              image: post.featured_image
                ? `${process.env.NEXT_PUBLIC_BASE_URL || "https://yourdomain.com"}${post.featured_image}`
                : undefined,
              author: {
                "@type": "Organization",
                name: "Founders Gang",
              },
              publisher: {
                "@type": "Organization",
                name: "Founders Gang",
                logo: {
                  "@type": "ImageObject",
                  url: `${process.env.NEXT_PUBLIC_BASE_URL || "https://yourdomain.com"}/logo.png`,
                },
              },
              datePublished: post.created_at,
              dateModified: post.updated_at,
              mainEntityOfPage: {
                "@type": "WebPage",
                "@id": `${process.env.NEXT_PUBLIC_BASE_URL || "https://yourdomain.com"}/blog/${post.slug}`,
              },
            }),
          }}
        />
      </article>
    </>
  )
}
