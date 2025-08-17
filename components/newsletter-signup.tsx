import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export function NewsletterSignup() {
  return (
    <section className="bg-gradient-to-r from-cyan-800 to-indigo-700 py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-black text-white mb-4">Subscribe for the Latest Insights</h2>
        <p className="text-xl text-cyan-100 mb-8 max-w-2xl mx-auto leading-relaxed">
          Get our best articles delivered to your inbox. No spam, just thoughtful content that sparks conversation.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
          <Input
            type="email"
            placeholder="Enter your email address"
            className="flex-1 bg-white/10 border-white/20 text-white placeholder:text-cyan-200 focus:bg-white/20"
          />
          <Button className="bg-white text-cyan-800 hover:bg-cyan-50 font-semibold px-8">Subscribe</Button>
        </div>
        <p className="text-sm text-cyan-200 mt-4">Join 2,500+ readers who trust us with their inbox</p>
      </div>
    </section>
  )
}
