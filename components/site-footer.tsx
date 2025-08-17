"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { createClientComponentClient } from "@supabase/auth-helpers-nextjs"
import { AlertCircle, CheckCircle, Instagram, Linkedin, Mail, MessageCircle } from "lucide-react"
import { useState } from "react"

export function SiteFooter() {
  const [email, setEmail] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null)
  const supabase = createClientComponentClient()

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email.trim()) return

    setIsSubmitting(true)
    setMessage(null)

    try {
      const { error } = await supabase.from("newsletter_subscriptions").insert([{ email: email.trim().toLowerCase() }])

      if (error) {
        if (error.code === "23505") {
          // Unique constraint violation
          setMessage({ type: "error", text: "You are already subscribed to our newsletter!" })
        } else {
          setMessage({ type: "error", text: "Something went wrong. Please try again." })
        }
      } else {
        setMessage({ type: "success", text: "Successfully subscribed to our newsletter!" })
        setEmail("")
      }
    } catch (error) {
      setMessage({ type: "error", text: "Something went wrong. Please try again." })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <footer className="bg-black text-white border-t border-gray-800">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
                <span className="text-black font-bold text-lg">B</span>
              </div>
              <h3 className="font-sans font-bold text-xl">Founders Gang</h3>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Your go-to source for startup stories, industry news, and the best tools to grow your business. Join
              thousands of entrepreneurs staying ahead of the curve.
            </p>
          </div>

          {/* Newsletter Subscription */}
          <div className="space-y-4">
            <h4 className="font-sans font-semibold text-lg">Stay Updated</h4>
            <p className="text-gray-400 text-sm">
              Get the latest startup insights and tool recommendations delivered to your inbox.
            </p>
            <form onSubmit={handleNewsletterSubmit} className="space-y-3">
              <div className="flex gap-2">
                <Input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-gray-900 border-gray-700 text-white placeholder-gray-400 focus:border-white"
                  required
                />
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-white text-black hover:bg-gray-200 font-medium px-6"
                >
                  {isSubmitting ? (
                    <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <Mail className="w-4 h-4" />
                  )}
                </Button>
              </div>
              {message && (
                <div
                  className={`flex items-center gap-2 text-sm ${
                    message.type === "success" ? "text-green-400" : "text-red-400"
                  }`}
                >
                  {message.type === "success" ? (
                    <CheckCircle className="w-4 h-4" />
                  ) : (
                    <AlertCircle className="w-4 h-4" />
                  )}
                  {message.text}
                </div>
              )}
            </form>
          </div>

          {/* Social Media & Community */}
          <div className="space-y-4">
            <h4 className="font-sans font-semibold text-lg">Connect With Us</h4>
            <p className="text-gray-400 text-sm">
              Follow us on social media and join our community for exclusive content.
            </p>
            <div className="flex flex-col gap-3">
              <a
                href="https://instagram.com/Founders Gang"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-gray-300 hover:text-white transition-colors group"
              >
                <Instagram className="w-5 h-5 group-hover:scale-110 transition-transform" />
                <span className="text-sm">Follow on Instagram</span>
              </a>
              <a
                href="https://linkedin.com/company/Founders Gang"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-gray-300 hover:text-white transition-colors group"
              >
                <Linkedin className="w-5 h-5 group-hover:scale-110 transition-transform" />
                <span className="text-sm">Connect on LinkedIn</span>
              </a>
              <a
                href="https://chat.whatsapp.com/Founders Gang-community"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-gray-300 hover:text-white transition-colors group border border-gray-700 hover:border-gray-600 px-4 py-2 rounded-lg"
              >
                <MessageCircle className="w-5 h-5 group-hover:scale-110 transition-transform" />
                <span className="text-sm font-medium">Join WhatsApp Community</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-8 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-sm">© 2024 Founders Gang. All rights reserved.</p>
          <div className="flex gap-6 text-sm text-gray-400">
            <a href="/about" className="hover:text-white transition-colors">
              About
            </a>
            <a href="/tools" className="hover:text-white transition-colors">
              Tools
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Privacy
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
