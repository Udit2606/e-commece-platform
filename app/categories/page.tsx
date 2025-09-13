import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { ArrowRight, Sparkles } from "lucide-react"
import { mockCategories } from "@/lib/mock-data"
import type { Category } from "@/lib/types"

export default function CategoriesPage() {
  const categories = mockCategories

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-br from-primary/10 via-background to-secondary/10">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center space-y-6">
              <div className="flex items-center justify-center space-x-2">
                <Sparkles className="h-8 w-8 text-primary" />
                <h1 className="text-4xl lg:text-5xl font-bold">Jewelry Categories</h1>
              </div>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Explore Mittal Jewellers' exquisite collection of Indian jewelry across different categories. 
                From traditional gold ornaments to modern diamond pieces, find your perfect jewelry.
              </p>
            </div>
          </div>
        </section>

        {/* Categories Grid */}
        <section className="py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-center items-center">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
                {categories?.map((category) => (
                <Link key={category.id} href={`/categories/${category.name.toLowerCase().replace(/\s+/g, '-')}`} className="group">
                  <Card className="h-full hover:shadow-lg transition-all duration-300 group-hover:scale-105">
                    <CardContent className="p-8">
                      <div className="text-center space-y-4">
                        <div className="w-16 h-16 mx-auto rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                          <span className="text-primary font-bold text-2xl">{category.name.charAt(0)}</span>
                        </div>
                        <div className="space-y-2">
                          <h3 className="font-semibold text-xl group-hover:text-primary transition-colors">
                            {category.name}
                          </h3>
                          <p className="text-sm text-muted-foreground line-clamp-2">
                            {category.description}
                          </p>
                        </div>
                        <Button variant="ghost" className="group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                          Explore Collection
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="max-w-3xl mx-auto space-y-6">
              <h2 className="text-3xl lg:text-4xl font-bold">Can't Find What You're Looking For?</h2>
              <p className="text-xl opacity-90">
                Our Mittal Jewellers experts are here to help you find the perfect piece. Contact us for personalized recommendations.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" variant="secondary" asChild>
                  <Link href="/products">
                    Browse All Jewelry
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  asChild
                  className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary bg-transparent"
                >
                  <Link href="/contact">Contact Expert</Link>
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
