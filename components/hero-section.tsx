import { Button } from "@/components/ui/button"
import { ArrowRight, Star } from "lucide-react"
import Link from "next/link"

export function HeroSection() {
  return (
    <section className="relative bg-gradient-to-br from-primary/10 via-background to-secondary/10 py-20 lg:py-32 overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-10 left-10 w-20 h-20 bg-primary/20 rounded-full animate-pulse-gentle"></div>
        <div className="absolute top-32 right-20 w-16 h-16 bg-secondary/20 rounded-full animate-pulse-gentle" style={{ animationDelay: '1s' }}></div>
        <div className="absolute bottom-20 left-1/4 w-12 h-12 bg-primary/30 rounded-full animate-pulse-gentle" style={{ animationDelay: '2s' }}></div>
        <div className="absolute bottom-32 right-1/3 w-24 h-24 bg-secondary/15 rounded-full animate-pulse-gentle" style={{ animationDelay: '0.5s' }}></div>
      </div>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto text-center">
          {/* Content */}
          <div className="space-y-10">
            <div className="space-y-4">
              <div className="flex items-center justify-center space-x-2 animate-fade-in-up animation-delay-100">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`h-4 w-4 fill-yellow-400 text-yellow-400 animate-pulse-gentle`} style={{ animationDelay: `${i * 0.1}s` }} />
                  ))}
                </div>
                <span className="text-sm text-muted-foreground">Trusted by 50,000+ families since 2003</span>
              </div>

              <h1 className="text-4xl lg:text-6xl font-bold text-balance">
                <span className="inline-block animate-fade-in-up animation-delay-200">Discover Exquisite Indian jewelry</span>
              </h1>

              <p className="text-xl text-muted-foreground text-pretty max-w-2xl mx-auto animate-fade-in-up animation-delay-600">
                Experience the timeless beauty of authentic Indian jewelry at Mittal Jewellers. From traditional gold ornaments to modern diamond pieces, find your perfect jewelry collection.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up animation-delay-800">
              <Button size="lg" asChild className="animate-pulse-gentle">
                <Link href="/products">
                  Shop Now
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild className="animate-pulse-gentle" style={{ animationDelay: '0.2s' }}>
                <Link href="/categories">Browse Jewelry Types</Link>
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 pt-8 border-t max-w-md mx-auto animate-fade-in-up animation-delay-1000">
              <div className="text-center animate-pulse-gentle" style={{ animationDelay: '0.1s' }}>
                <div className="text-2xl font-bold text-primary">5,000+</div>
                <div className="text-sm text-muted-foreground">Jewelry Pieces</div>
              </div>
              <div className="text-center animate-pulse-gentle" style={{ animationDelay: '0.2s' }}>
                <div className="text-2xl font-bold text-primary">22K</div>
                <div className="text-sm text-muted-foreground">Pure Gold</div>
              </div>
              <div className="text-center animate-pulse-gentle" style={{ animationDelay: '0.3s' }}>
                <div className="text-2xl font-bold text-primary">24/7</div>
                <div className="text-sm text-muted-foreground">Expert Support</div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}