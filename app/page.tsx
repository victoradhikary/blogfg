import { BlogHeader } from "@/components/blog-header"
import { BlogHero } from "@/components/blog-hero"
import { FeaturesSection } from "@/components/features-section"
import { LatestBlogs } from "@/components/latest-blogs"
import { LatestNews } from "@/components/latest-news"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <BlogHeader />
      <main>
        <BlogHero />
        <FeaturesSection />
        <LatestBlogs />
        <LatestNews />
      </main>
    </div>
  )
}
