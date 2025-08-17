import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const popularPosts = [
  {
    title: "10 Productivity Hacks That Actually Work",
    readTime: "3 min read",
    views: "2.1k views",
  },
  {
    title: "The Science of Habit Formation",
    readTime: "6 min read",
    views: "1.8k views",
  },
  {
    title: "Digital Detox: A Beginner's Guide",
    readTime: "4 min read",
    views: "1.5k views",
  },
]

const categories = [
  { name: "Technology", count: 12 },
  { name: "Lifestyle", count: 8 },
  { name: "Psychology", count: 6 },
  { name: "Design", count: 5 },
  { name: "Personal Growth", count: 9 },
  { name: "Communication", count: 4 },
]

export function BlogSidebar() {
  return (
    <div className="space-y-8">
      {/* Popular Posts */}
      <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-md">
        <CardHeader>
          <CardTitle className="text-xl font-black text-cyan-800">Popular Posts</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {popularPosts.map((post, index) => (
            <div key={index} className="group cursor-pointer">
              <h4 className="font-semibold text-slate-800 group-hover:text-indigo-600 transition-colors leading-tight mb-2">
                {post.title}
              </h4>
              <div className="flex items-center gap-2 text-sm text-slate-500">
                <span>{post.readTime}</span>
                <span>•</span>
                <span>{post.views}</span>
              </div>
              {index < popularPosts.length - 1 && <hr className="mt-4 border-slate-200" />}
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Categories */}
      <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-md">
        <CardHeader>
          <CardTitle className="text-xl font-black text-cyan-800">Categories</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {categories.map((category) => (
              <div key={category.name} className="flex items-center justify-between group cursor-pointer">
                <span className="text-slate-700 group-hover:text-indigo-600 transition-colors font-medium">
                  {category.name}
                </span>
                <Badge variant="outline" className="text-slate-500 border-slate-300">
                  {category.count}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* About */}
      <Card className="bg-gradient-to-br from-cyan-800 to-indigo-700 text-white border-0 shadow-md">
        <CardHeader>
          <CardTitle className="text-xl font-black">About Founders Gang</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-cyan-50 leading-relaxed">
            We're passionate about sharing insights that matter. Our goal is to create content that not only informs but
            inspires meaningful conversations and personal growth.
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
