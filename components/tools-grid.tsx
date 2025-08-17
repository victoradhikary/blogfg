"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ExternalLink } from "lucide-react"
import Image from "next/image"
import type { Tool } from "@/lib/types"

interface ToolsGridProps {
  featuredTools: Tool[]
  allTools: Tool[]
  categories: string[]
}

export function ToolsGrid({ featuredTools, allTools, categories }: ToolsGridProps) {
  const regularTools = allTools.filter((tool) => !tool.featured)

  return (
    <div className="space-y-12">
      {/* Category Filter */}
      <div className="flex flex-wrap gap-2 justify-center">
        <Badge
          variant="default"
          className="cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors px-4 py-2"
        >
          All
        </Badge>
        {categories.map((category) => (
          <Badge
            key={category}
            variant="secondary"
            className="cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors px-4 py-2"
          >
            {category}
          </Badge>
        ))}
      </div>

      {/* Featured Tools */}
      {featuredTools.length > 0 && (
        <div>
          <h2 className="text-2xl font-bold text-foreground mb-6 font-heading">Featured Tools</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredTools.map((tool) => (
              <Card
                key={tool.id}
                className="group hover:shadow-lg transition-all duration-300 border-2 border-primary/20 flex flex-col h-full"
              >
                <CardHeader className="p-0">
                  <div className="relative overflow-hidden rounded-t-lg aspect-video">
                    <Image
                      src={tool.thumbnail || "/placeholder.svg"}
                      alt={tool.name}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <Badge className="absolute top-3 right-3 bg-primary text-primary-foreground">{tool.category}</Badge>
                  </div>
                </CardHeader>
                <CardContent className="p-6 flex flex-col flex-grow">
                  <CardTitle className="text-xl font-bold mb-2 font-heading">{tool.name}</CardTitle>
                  <CardDescription className="text-muted-foreground mb-4 flex-grow line-clamp-3">
                    {tool.description}
                  </CardDescription>
                  <Button
                    className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors mt-auto bg-transparent"
                    variant="outline"
                    onClick={() => window.open(tool.website_url, "_blank")}
                  >
                    Visit Tool
                    <ExternalLink className="ml-2 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* All Tools */}
      <div>
        <h2 className="text-2xl font-bold text-foreground mb-6 font-heading">All Tools</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {regularTools.map((tool) => (
            <Card key={tool.id} className="group hover:shadow-lg transition-all duration-300 flex flex-col h-full">
              <CardHeader className="p-0">
                <div className="relative overflow-hidden rounded-t-lg aspect-video">
                  <Image
                    src={tool.thumbnail || "/placeholder.svg"}
                    alt={tool.name}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <Badge variant="secondary" className="absolute top-3 right-3">
                    {tool.category}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="p-6 flex flex-col flex-grow">
                <CardTitle className="text-xl font-bold mb-2 font-heading">{tool.name}</CardTitle>
                <CardDescription className="text-muted-foreground mb-4 flex-grow line-clamp-3">
                  {tool.description}
                </CardDescription>
                <Button
                  className="w-full mt-auto bg-transparent"
                  variant="outline"
                  onClick={() => window.open(tool.website_url, "_blank")}
                >
                  Visit Tool
                  <ExternalLink className="ml-2 h-4 w-4" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
