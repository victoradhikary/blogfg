import { Button } from "@/components/ui/button"
import Link from "next/link"

export function BlogHero() {
  return (
    <section className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 border-b border-border">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 sm:mb-8 leading-tight font-heading">
          Founders Gang
        </h1>
        <p className="text-lg sm:text-xl text-muted-foreground mb-8 sm:mb-12 leading-relaxed max-w-2xl mx-auto font-medium px-4">
          Where startup founders connect, share stories, and discover the tools that drive success. Join the community
          that's building the future.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center px-4">
          <Link href="/category/startup-stories">
            <Button className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-primary-foreground px-8 sm:px-10 py-3 sm:py-4 rounded-lg font-semibold transition-all duration-200 hover:scale-105 font-heading">
              Read Stories
            </Button>
          </Link>
          <Link href="/tools">
            <Button
              variant="outline"
              className="w-full sm:w-auto border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground px-8 sm:px-10 py-3 sm:py-4 rounded-lg font-semibold transition-all duration-200 font-heading bg-transparent"
            >
              Explore Tools
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
