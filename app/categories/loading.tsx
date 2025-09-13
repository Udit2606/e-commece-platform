import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Skeleton } from "@/components/ui/skeleton"
import { Card, CardContent } from "@/components/ui/card"

export default function CategoriesLoading() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section Skeleton */}
        <section className="py-20 bg-gradient-to-br from-primary/10 via-background to-secondary/10">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center space-y-6">
              <Skeleton className="h-12 w-96 mx-auto" />
              <Skeleton className="h-6 w-3/4 mx-auto" />
            </div>
          </div>
        </section>

        {/* Categories Grid Skeleton */}
        <section className="py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {Array.from({ length: 8 }).map((_, i) => (
                <Card key={i} className="h-full">
                  <CardContent className="p-8">
                    <div className="text-center space-y-4">
                      <Skeleton className="w-16 h-16 rounded-full mx-auto" />
                      <div className="space-y-2">
                        <Skeleton className="h-6 w-3/4 mx-auto" />
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-2/3 mx-auto" />
                      </div>
                      <Skeleton className="h-10 w-32 mx-auto" />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section Skeleton */}
        <section className="py-20 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="max-w-3xl mx-auto space-y-6">
              <Skeleton className="h-12 w-96 mx-auto bg-primary-foreground/20" />
              <Skeleton className="h-6 w-3/4 mx-auto bg-primary-foreground/20" />
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Skeleton className="h-12 w-40 bg-primary-foreground/20" />
                <Skeleton className="h-12 w-32 bg-primary-foreground/20" />
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
