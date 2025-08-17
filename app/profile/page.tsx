import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"
import type { Metadata } from "next"
import ProfileForm from "@/components/profile-form"
import AdminContentManager from "@/components/admin-content-manager"
import { BlogHeader } from "@/components/blog-header"

export const metadata: Metadata = {
  title: "Profile | Founders Gang",
  description: "Manage your profile settings",
}

export default async function ProfilePage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/auth/login")
  }

  // Try to get user profile, but handle the case where it might not exist or cause recursion
  let profile = null
  let isAdmin = false

  try {
    const { data: profileData, error } = await supabase.from("profiles").select("*").eq("id", user.id).single()

    if (!error && profileData) {
      profile = profileData
      isAdmin = profileData.is_admin || false
    }
  } catch (error) {
    console.log("[v0] Profile fetch error (using fallback):", error)
    // Create a basic profile object from user data
    profile = {
      id: user.id,
      email: user.email,
      full_name: user.user_metadata?.full_name || "",
      avatar_url: user.user_metadata?.avatar_url || "",
      bio: "",
      is_admin: false,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    }
  }

  return (
    <div className="min-h-screen bg-white relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-50 via-white to-gray-100"></div>
      <div className="absolute top-0 left-0 w-full h-full opacity-30">
        <div className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full blur-3xl"></div>
        <div className="absolute top-40 right-20 w-48 h-48 bg-gradient-to-br from-pink-100 to-orange-100 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-1/3 w-40 h-40 bg-gradient-to-br from-green-100 to-blue-100 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10">
        <BlogHeader />
        <div className="container mx-auto px-4 py-12 max-w-6xl">
          {/* Header section with improved typography */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4 font-sans">Profile Settings</h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Manage your account information and customize your presence in the Founders Gang community
            </p>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto mt-6 rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              <ProfileForm user={user} profile={profile} />
            </div>

            {isAdmin && (
              <div>
                <AdminContentManager userId={user.id} />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
