import Link from "next/link"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { getBlogPostsByCategory } from "@/lib/data/blog"
import { format } from "date-fns"
import { Clock, ArrowRight, TrendingUp } from "lucide-react"

export async function LatestNews() {
  const newsPosts = await getBlogPostsByCategory("startup-news", 4)

  return (
    <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-12">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4 font-heading">Latest News</h2>
            <p className="text-lg text-muted-foreground">
              Stay updated with the latest happenings in the startup ecosystem
            </p>
          </div>
          <Link href="/category/startup-news">
            <Button variant="outline" className="hidden sm:flex items-center gap-2 bg-transparent">
              View All News
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {newsPosts.map((post, index) => (
            <Card
              key={post.id}
              className={`group hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer border-0 bg-white ${
                index === 0 ? "md:col-span-2" : ""
              }`}
            >
              <Link href={`/blog/${post.slug}`} className="block">
                <div className={`flex ${index === 0 ? "flex-col md:flex-row" : "flex-col"}`}>
                  <div className={`${index === 0 ? "md:w-1/2" : "w-full"} aspect-video overflow-hidden`}>
                    <img
                      src={post.featured_image || "/placeholder.svg?height=200&width=400"}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className={`${index === 0 ? "md:w-1/2" : "w-full"} p-6`}>
                    <CardHeader className="p-0 mb-4">
                      <div className="flex items-center gap-3 mb-3">
                        <Badge variant="secondary" className="bg-orange-100 text-orange-700 hover:bg-orange-200">
                          <TrendingUp className="w-3 h-3 mr-1" />
                          {post.category?.name || "News"}
                        </Badge>
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          <Clock className="w-3 h-3" />
                          {post.read_time} min
                        </div>
                      </div>
                      <h3
                        className={`font-bold text-foreground group-hover:text-primary transition-colors leading-tight font-heading line-clamp-2 ${
                          index === 0 ? "text-2xl" : "text-lg"
                        }`}
                      >
                        {post.title}
                      </h3>
                    </CardHeader>
                    <CardContent className="p-0">
                      <p
                        className={`text-muted-foreground leading-relaxed mb-4 ${
                          index === 0 ? "line-clamp-4" : "line-clamp-3"
                        }`}
                      >
                        {post.excerpt}
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-muted-foreground">
                          {format(new Date(post.created_at), "MMM dd, yyyy")}
                        </span>
                        <span className="text-primary font-semibold text-sm group-hover:gap-2 flex items-center gap-1 transition-all">
                          Read More
                          <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                        </span>
                      </div>
                    </CardContent>
                  </div>
                </div>
              </Link>
            </Card>
          ))}
        </div>
        <div className="text-center mt-8 sm:hidden">
          <Link href="/category/startup-news">
            <Button variant="outline" className="w-full bg-transparent">
              View All News
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
