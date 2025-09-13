import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Skeleton } from "@/components/ui/skeleton"
import { Card, CardContent } from "@/components/ui/card"

export default function CategoryLoading() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Breadcrumb Skeleton */}
        <section className="py-4 bg-muted/30">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <Skeleton className="h-4 w-64" />
          </div>
        </section>

        {/* Category Header Skeleton */}
        <section className="py-12">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-8">
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <Skeleton className="h-10 w-32" />
                  <Skeleton className="h-6 w-16" />
                </div>
                <Skeleton className="h-10 w-64" />
                <Skeleton className="h-6 w-96" />
              </div>
            </div>

            {/* Filters Skeleton */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <Skeleton className="h-8 w-20" />
              <Skeleton className="h-8 w-24" />
            </div>

            {/* Products Grid Skeleton */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {Array.from({ length: 8 }).map((_, i) => (
                <Card key={i} className="group overflow-hidden hover:shadow-lg transition-all duration-300">
                  <Skeleton className="aspect-square w-full" />
                  <CardContent className="p-4">
                    <div className="space-y-2">
                      <Skeleton className="h-4 w-16" />
                      <Skeleton className="h-6 w-3/4" />
                      <Skeleton className="h-4 w-full" />
                      <div className="flex items-center justify-between">
                        <Skeleton className="h-8 w-20" />
                        <Skeleton className="h-4 w-16" />
                      </div>
                    </div>
                    <div className="mt-4">
                      <Skeleton className="h-10 w-full" />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
