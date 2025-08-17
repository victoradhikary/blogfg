"use client"

import { useState, useEffect } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Search, FileText, PenToolIcon as Tool, ExternalLink, Loader2 } from "lucide-react"
import Link from "next/link"
import { searchContent } from "@/lib/data/search"
import type { SearchResult } from "@/lib/types"

export function SearchModal() {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState("")
  const [results, setResults] = useState<SearchResult[]>([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const searchTimer = setTimeout(async () => {
      if (query.trim().length > 0) {
        setLoading(true)
        try {
          const searchResults = await searchContent(query)
          setResults(searchResults)
        } catch (error) {
          console.error("Search error:", error)
          setResults([])
        } finally {
          setLoading(false)
        }
      } else {
        setResults([])
      }
    }, 300) // Debounce search by 300ms

    return () => clearTimeout(searchTimer)
  }, [query])

  const blogResults = results.filter((result) => result.type === "blog")
  const toolResults = results.filter((result) => result.type === "tool")
  const totalResults = results.length

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm" className="p-2 bg-transparent">
          <Search className="h-4 w-4" />
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-hidden">
        <DialogHeader>
          <DialogTitle className="font-heading">Search</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search posts and tools..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="pl-10"
              autoFocus
            />
            {loading && (
              <Loader2 className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 animate-spin text-muted-foreground" />
            )}
          </div>

          {query.length > 0 && !loading && (
            <div className="text-sm text-muted-foreground">
              {totalResults} result{totalResults !== 1 ? "s" : ""} found
            </div>
          )}

          <div className="max-h-96 overflow-y-auto space-y-4">
            {/* Blog Posts Results */}
            {blogResults.length > 0 && (
              <div>
                <h3 className="font-semibold text-foreground mb-3 font-heading">Blog Posts</h3>
                <div className="space-y-2">
                  {blogResults.map((post) => (
                    <Link
                      key={post.id}
                      href={`/blog/${post.slug}`}
                      onClick={() => setOpen(false)}
                      className="block p-3 rounded-lg border hover:bg-muted/50 transition-colors"
                    >
                      <div className="flex items-start gap-3">
                        <FileText className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                        <div className="flex-1 min-w-0">
                          <h4 className="font-medium text-foreground line-clamp-1">{post.title}</h4>
                          <p className="text-sm text-muted-foreground line-clamp-2 mt-1">{post.excerpt}</p>
                          {post.category && (
                            <Badge variant="secondary" className="mt-2 text-xs">
                              {post.category}
                            </Badge>
                          )}
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Tools Results */}
            {toolResults.length > 0 && (
              <div>
                <h3 className="font-semibold text-foreground mb-3 font-heading">Tools</h3>
                <div className="space-y-2">
                  {toolResults.map((tool) => (
                    <button
                      key={tool.id}
                      onClick={() => {
                        if (tool.url) {
                          window.open(tool.url, "_blank")
                        }
                        setOpen(false)
                      }}
                      className="w-full text-left p-3 rounded-lg border hover:bg-muted/50 transition-colors"
                    >
                      <div className="flex items-start gap-3">
                        <Tool className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <h4 className="font-medium text-foreground">{tool.title}</h4>
                            <ExternalLink className="h-3 w-3 text-muted-foreground" />
                          </div>
                          <p className="text-sm text-muted-foreground line-clamp-2 mt-1">{tool.excerpt}</p>
                          {tool.category && (
                            <Badge variant="secondary" className="mt-2 text-xs">
                              {tool.category}
                            </Badge>
                          )}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Loading State */}
            {loading && query.length > 0 && (
              <div className="text-center py-8">
                <Loader2 className="h-8 w-8 animate-spin text-muted-foreground mx-auto mb-4" />
                <p className="text-sm text-muted-foreground">Searching...</p>
              </div>
            )}

            {/* No Results */}
            {query.length > 0 && !loading && totalResults === 0 && (
              <div className="text-center py-8">
                <Search className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="font-semibold text-foreground mb-2">No results found</h3>
                <p className="text-sm text-muted-foreground">
                  Try searching with different keywords or browse our categories.
                </p>
              </div>
            )}

            {/* Empty State */}
            {query.length === 0 && (
              <div className="text-center py-8">
                <Search className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="font-semibold text-foreground mb-2">Search our content</h3>
                <p className="text-sm text-muted-foreground">Find blog posts, startup stories, news, and tools.</p>
              </div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
