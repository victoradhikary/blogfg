import { BookOpen, Newspaper, Wrench, Users } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

export function FeaturesSection() {
  const features = [
    {
      icon: BookOpen,
      title: "Startup Stories",
      description: "Real experiences from founders who've been there, done that, and lived to tell the tale.",
    },
    {
      icon: Newspaper,
      title: "Latest News",
      description: "Stay updated with the freshest news and trends shaping the startup ecosystem.",
    },
    {
      icon: Wrench,
      title: "Essential Tools",
      description: "Discover the tools and resources that successful startups use to scale and grow.",
    },
    {
      icon: Users,
      title: "Community",
      description: "Connect with like-minded founders and build meaningful relationships.",
    },
  ]

  return (
    <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4 font-heading">
            Everything You Need to Succeed
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            From inspiring stories to practical tools, we've got everything founders need to build and scale their
            startups.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border-0 bg-white"
            >
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2 font-heading">{feature.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
