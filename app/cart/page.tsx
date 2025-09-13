// Cart page - no auth required for demo
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { CartPageContent } from "@/components/cart-page-content"

export default function CartPage() {
  // No auth required for demo

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <CartPageContent />
      </main>
      <Footer />
    </div>
  )
}
