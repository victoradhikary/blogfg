import { BlogHeader } from "@/components/blog-header"
import { ToolsGrid } from "@/components/tools-grid"
import { getAllTools, getFeaturedTools, getToolCategories } from "@/lib/data/tools"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Startup Tools Directory | Founders Gang Blog",
  description:
    "Discover the best tools and resources for startups, entrepreneurs, and growing businesses. Curated collection of productivity, marketing, and development tools.",
  keywords: ["startup tools", "entrepreneur resources", "business tools", "productivity apps", "marketing tools"],
  openGraph: {
    title: "Startup Tools Directory | Founders Gang Blog",
    description: "Discover the best tools and resources for startups, entrepreneurs, and growing businesses.",
    type: "website",
    url: `${process.env.NEXT_PUBLIC_BASE_URL}/tools`,
    images: [
      {
        url: "/tools-directory-og.png",
        width: 1200,
        height: 630,
        alt: "Startup Tools Directory",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Startup Tools Directory | Founders Gang Blog",
    description: "Discover the best tools and resources for startups, entrepreneurs, and growing businesses.",
    images: ["/tools-directory-og.png"],
  },
}

export default async function ToolsPage() {
  const [featuredTools, allTools, categories] = await Promise.all([
    getFeaturedTools(),
    getAllTools(),
    getToolCategories(),
  ])

  return (
    <div className="min-h-screen bg-background">
      <BlogHeader />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 font-heading">Startup Tools Directory</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Discover the best tools and resources for startups, entrepreneurs, and growing businesses. From productivity
            apps to marketing platforms, find everything you need to scale your startup.
          </p>
        </div>

        <ToolsGrid featuredTools={featuredTools} allTools={allTools} categories={categories} />
      </main>
    </div>
  )
}
