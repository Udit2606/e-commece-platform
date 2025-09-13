import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { HeroSection } from "@/components/hero-section"
import { ProductCard } from "@/components/product-card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { ArrowRight, Truck, Shield, Headphones, RotateCcw } from "lucide-react"
import { mockProducts, mockCategories } from "@/lib/mock-data"
import type { Product } from "@/lib/types"

export default function HomePage() {
  // Use mock data instead of Supabase
  const featuredProducts = mockProducts.filter(product => product.featured).slice(0, 6)
  const categories = mockCategories.slice(0, 5)

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <HeroSection />

        {/* Features Section */}
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="text-center space-y-4">
                <div className="w-12 h-12 mx-auto rounded-full bg-primary/10 flex items-center justify-center">
                  <Truck className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold">Secure Delivery</h3>
                <p className="text-sm text-muted-foreground">Insured delivery above ₹10,000</p>
              </div>

              <div className="text-center space-y-4">
                <div className="w-12 h-12 mx-auto rounded-full bg-primary/10 flex items-center justify-center">
                  <Shield className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold">Hallmarked Gold</h3>
                <p className="text-sm text-muted-foreground">BIS certified authenticity</p>
              </div>

              <div className="text-center space-y-4">
                <div className="w-12 h-12 mx-auto rounded-full bg-primary/10 flex items-center justify-center">
                  <Headphones className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold">Expert Guidance</h3>
                <p className="text-sm text-muted-foreground">Jewelry consultation</p>
              </div>

              <div className="text-center space-y-4">
                <div className="w-12 h-12 mx-auto rounded-full bg-primary/10 flex items-center justify-center">
                  <RotateCcw className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold">Easy Exchange</h3>
                <p className="text-sm text-muted-foreground">30-day exchange policy</p>
              </div>
            </div>
          </div>
        </section>

        {/* Categories Section */}
        <section className="py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center space-y-4 mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold">Shop by Jewelry Type</h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Discover our exquisite collection of traditional and modern Indian jewelry pieces.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
              {categories?.map((category) => (
                <Link key={category.id} href={`/categories/${category.name.toLowerCase().replace(/\s+/g, '-')}`} className="group">
                  <div className="aspect-square rounded-lg bg-gradient-to-br from-primary/10 to-secondary/10 p-6 hover:shadow-lg transition-all duration-300 group-hover:scale-105">
                    <div className="h-full flex flex-col items-center justify-center text-center space-y-3">
                      <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                        <span className="text-primary font-semibold text-lg">{category.name.charAt(0)}</span>
                      </div>
                      <h3 className="font-semibold group-hover:text-primary transition-colors">{category.name}</h3>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Products Section */}
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-12">
              <div className="space-y-4">
                <div className="flex items-center space-x-2">
                  <Badge variant="secondary">Featured</Badge>
                  <span className="text-sm text-muted-foreground">Handpicked for you</span>
                </div>
                <h2 className="text-3xl lg:text-4xl font-bold">Featured Jewelry</h2>
                <p className="text-muted-foreground text-lg">Discover our most popular and highly-rated jewelry pieces.</p>
              </div>

              <Button variant="outline" asChild className="hidden sm:flex bg-transparent">
                <Link href="/products">
                  View All
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredProducts?.map((product: Product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            <div className="text-center mt-8 sm:hidden">
              <Button variant="outline" asChild>
                <Link href="/products">
                  View All Products
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="max-w-3xl mx-auto space-y-6">
              <h2 className="text-3xl lg:text-4xl font-bold">Ready to Find Your Perfect Jewelry?</h2>
              <p className="text-xl opacity-90">
                Join 50,000+ families who trust Mittal Jewellers for authentic Indian gold, silver, and diamond jewelry.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" variant="secondary" asChild>
                  <Link href="/products">
                    Browse Jewelry
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  asChild
                  className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary bg-transparent"
                >
                  <Link href="/auth/sign-up">Create Account</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
