// Profile page - no auth required for demo
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ProfileContent } from "@/components/profile-content"

export default function ProfilePage() {
  // No auth required for demo

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <ProfileContent />
      </main>
      <Footer />
    </div>
  )
}
