import type { Metadata } from "next"
import SignUpForm from "@/components/signup-form"

export const metadata: Metadata = {
  title: "Sign Up | Founders Gang",
  description: "Create your Founders Gang account",
}

export default function SignUpPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,0,0,0.02)_0%,transparent_50%)]" />
      <div className="absolute top-0 left-0 w-full h-full bg-[linear-gradient(45deg,transparent_25%,rgba(0,0,0,0.01)_25%,rgba(0,0,0,0.01)_50%,transparent_50%,transparent_75%,rgba(0,0,0,0.01)_75%)] bg-[length:20px_20px]" />

      <div className="relative z-10 w-full max-w-md">
        <SignUpForm />
      </div>
    </div>
  )
}
