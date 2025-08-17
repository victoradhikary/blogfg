import { BlogHeader } from "@/components/blog-header"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Github, Linkedin, Mail, Twitter } from "lucide-react"
import type { Metadata } from "next"
import Image from "next/image"

export const metadata: Metadata = {
  title: "About Us | Founders Gang Blog - Startup Stories & Insights",
  description:
    "Learn about Founders Gang Blog, your go-to source for startup stories, entrepreneurship insights, and the latest tools for growing businesses. Founded by passionate entrepreneurs.",
  keywords: [
    "about Founders Gang blog",
    "startup blog team",
    "entrepreneurship writers",
    "startup stories authors",
    "business blog about",
  ],
  authors: [{ name: "Founders Gang Team" }],
  openGraph: {
    title: "About Us | Founders Gang Blog - Startup Stories & Insights",
    description:
      "Learn about Founders Gang Blog, your go-to source for startup stories, entrepreneurship insights, and the latest tools for growing businesses.",
    type: "website",
    url: `${process.env.NEXT_PUBLIC_BASE_URL}/about`,
    images: [
      {
        url: "/about-team-og.png",
        width: 1200,
        height: 630,
        alt: "Founders Gang Blog Team",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Us | Founders Gang Blog - Startup Stories & Insights",
    description:
      "Learn about Founders Gang Blog, your go-to source for startup stories, entrepreneurship insights, and the latest tools.",
    images: ["/about-team-og.png"],
  },
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_BASE_URL}/about`,
  },
}

const teamMembers = [
  {
    name: "Sarah Chen",
    role: "Founder & Editor-in-Chief",
    bio: "Former startup founder with 8+ years in tech. Passionate about sharing stories that inspire the next generation of entrepreneurs.",
    image: "/team-sarah-chen.png",
    social: {
      twitter: "https://twitter.com/sarahchen",
      linkedin: "https://linkedin.com/in/sarahchen",
    },
  },
  {
    name: "Michael Rodriguez",
    role: "Senior Writer",
    bio: "Tech journalist and startup advisor. Covers emerging trends and breakthrough innovations in the startup ecosystem.",
    image: "/team-michael-rodriguez.png",
    social: {
      twitter: "https://twitter.com/mrodriguez",
      github: "https://github.com/mrodriguez",
    },
  },
  {
    name: "Alex Thompson",
    role: "Research Analyst",
    bio: "Data-driven storyteller specializing in startup funding trends and market analysis. MBA from Stanford.",
    image: "/team-alex-thompson.png",
    social: {
      linkedin: "https://linkedin.com/in/alexthompson",
    },
  },
]

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <BlogHeader />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 font-heading">About Founders Gang</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            We're passionate storytellers dedicated to sharing the journeys, insights, and tools that shape the startup
            world. Our mission is to inspire and empower the next generation of entrepreneurs.
          </p>
        </div>

        {/* Mission Section */}
        <div className="mb-16">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-6 font-heading">Our Mission</h2>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                At Founders Gang, we believe every startup has a story worth telling. We curate and share the most
                compelling narratives from the entrepreneurial world, from garage startups to unicorn companies.
              </p>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Our goal is to provide actionable insights, inspire innovation, and connect entrepreneurs with the tools
                and knowledge they need to succeed.
              </p>
              <div className="flex flex-wrap gap-2">
                <Badge variant="secondary">Startup Stories</Badge>
                <Badge variant="secondary">Industry News</Badge>
                <Badge variant="secondary">Tool Reviews</Badge>
                <Badge variant="secondary">Entrepreneur Insights</Badge>
              </div>
            </div>
            <div className="relative">
              <Image
                src="/startup-team-collaboration.png"
                alt="Startup team collaboration"
                width={500}
                height={400}
                className="rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>

        {/* Team Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-foreground mb-8 text-center font-heading">Meet Our Team</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="relative w-32 h-32 mx-auto mb-4">
                    <Image
                      src={member.image || "/placeholder.svg"}
                      alt={member.name}
                      width={128}
                      height={128}
                      className="rounded-full object-cover"
                    />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-2 font-heading">{member.name}</h3>
                  <p className="text-primary font-medium mb-3">{member.role}</p>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4">{member.bio}</p>
                  <div className="flex justify-center gap-3">
                    {member.social.twitter && (
                      <Button variant="outline" size="sm" className="p-2 bg-transparent">
                        <Twitter className="h-4 w-4" />
                      </Button>
                    )}
                    {member.social.linkedin && (
                      <Button variant="outline" size="sm" className="p-2 bg-transparent">
                        <Linkedin className="h-4 w-4" />
                      </Button>
                    )}
                    {member.social.github && (
                      <Button variant="outline" size="sm" className="p-2 bg-transparent">
                        <Github className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Values Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-foreground mb-8 text-center font-heading">Our Values</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-foreground mb-3 font-heading">Authenticity</h3>
                <p className="text-muted-foreground leading-relaxed">
                  We share real stories from real entrepreneurs, including both successes and failures, to provide
                  genuine insights into the startup journey.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-foreground mb-3 font-heading">Innovation</h3>
                <p className="text-muted-foreground leading-relaxed">
                  We spotlight cutting-edge ideas, emerging technologies, and innovative approaches that are shaping the
                  future of business.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-foreground mb-3 font-heading">Community</h3>
                <p className="text-muted-foreground leading-relaxed">
                  We foster connections within the entrepreneurial ecosystem, bringing together founders, investors, and
                  industry experts.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-foreground mb-3 font-heading">Impact</h3>
                <p className="text-muted-foreground leading-relaxed">
                  We focus on startups and stories that have the potential to create positive change in the world and
                  solve meaningful problems.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Contact Section */}
        <div className="text-center bg-muted/30 rounded-lg p-8">
          <h2 className="text-3xl font-bold text-foreground mb-4 font-heading">Get In Touch</h2>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto leading-relaxed">
            Have a story to share or want to collaborate? We'd love to hear from you. Reach out to discuss partnerships,
            guest posts, or just to say hello.
          </p>
          <div className="flex justify-center gap-4">
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
              <Mail className="mr-2 h-4 w-4" />
              Contact Us
            </Button>
            <Button variant="outline">
              <Twitter className="mr-2 h-4 w-4" />
              Follow Us
            </Button>
          </div>
        </div>
      </main>

      {/* Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "AboutPage",
            name: "About Founders Gang Blog",
            description:
              "Learn about Founders Gang Blog, your go-to source for startup stories, entrepreneurship insights, and the latest tools for growing businesses.",
            url: `${process.env.NEXT_PUBLIC_BASE_URL}/about`,
            mainEntity: {
              "@type": "Organization",
              name: "Founders Gang Blog",
              description: "A blog focused on startup stories, entrepreneurship insights, and business tools.",
              url: process.env.NEXT_PUBLIC_BASE_URL,
              founder: teamMembers.map((member) => ({
                "@type": "Person",
                name: member.name,
                jobTitle: member.role,
                description: member.bio,
              })),
            },
          }),
        }}
      />
    </div>
  )
}
