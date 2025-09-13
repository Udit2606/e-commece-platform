import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Award, Users, Star, Shield, Heart, Gem, Clock, MapPin, Phone, Mail, MessageCircle } from "lucide-react"
import Link from "next/link"

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-16 bg-gradient-to-br from-primary/10 via-background to-secondary/10">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center space-y-6">
              <h1 className="text-4xl lg:text-5xl font-bold">About Mittal Jewellers</h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Your trusted family jeweller for authentic Indian gold, silver, and diamond jewelry since 2003. 
                We've been crafting beautiful memories and celebrating life's precious moments for over two decades.
              </p>
            </div>
          </div>
        </section>

        {/* Our Story */}
        <section className="py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto text-center">
              <div className="space-y-6">
                <h2 className="text-3xl font-bold">Our Story</h2>
                <p className="text-lg text-muted-foreground">
                  Founded in 2003, Mittal Jewellers began as a small family business in Gandhi Chowk, Behat, 
                  with a simple mission: to provide authentic, high-quality jewelry that celebrates Indian traditions 
                  and craftsmanship.
                </p>
                <p className="text-lg text-muted-foreground">
                  Over the years, we've grown from a local jewelry store to a trusted name in the region, 
                  serving over 50,000 families with our commitment to authenticity, quality, and customer satisfaction. 
                  Our journey has been built on the foundation of trust, tradition, and timeless beauty.
                </p>
                <div className="flex flex-wrap gap-4 justify-center">
                  <Badge variant="secondary" className="text-sm px-4 py-2">
                    <Award className="h-4 w-4 mr-2" />
                    20+ Years Experience
                  </Badge>
                  <Badge variant="secondary" className="text-sm px-4 py-2">
                    <Users className="h-4 w-4 mr-2" />
                    50,000+ Happy Customers
                  </Badge>
                  <Badge variant="secondary" className="text-sm px-4 py-2">
                    <Shield className="h-4 w-4 mr-2" />
                    BIS Certified
                  </Badge>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Our Values */}
        <section className="py-16 bg-muted/50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Our Values</h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                The principles that guide everything we do at Mittal Jewellers
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <Card className="text-center">
                <CardHeader>
                  <div className="w-16 h-16 mx-auto rounded-full bg-primary/10 flex items-center justify-center mb-4">
                    <Shield className="h-8 w-8 text-primary" />
                  </div>
                  <CardTitle>Authenticity</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Every piece is BIS hallmarked and certified. We guarantee 100% authentic gold, silver, and diamonds.
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center">
                <CardHeader>
                  <div className="w-16 h-16 mx-auto rounded-full bg-primary/10 flex items-center justify-center mb-4">
                    <Star className="h-8 w-8 text-primary" />
                  </div>
                  <CardTitle>Quality</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    We use only the finest materials and employ master craftsmen with decades of experience.
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center">
                <CardHeader>
                  <div className="w-16 h-16 mx-auto rounded-full bg-primary/10 flex items-center justify-center mb-4">
                    <Heart className="h-8 w-8 text-primary" />
                  </div>
                  <CardTitle>Trust</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Built over 20 years of honest business practices and genuine care for our customers.
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center">
                <CardHeader>
                  <div className="w-16 h-16 mx-auto rounded-full bg-primary/10 flex items-center justify-center mb-4">
                    <Gem className="h-8 w-8 text-primary" />
                  </div>
                  <CardTitle>Tradition</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Preserving and celebrating Indian jewelry traditions while embracing modern designs.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Our Services */}
        <section className="py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Our Services</h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Comprehensive jewelry solutions tailored to your needs
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <Card>
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <Gem className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle>Custom Jewelry Design</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Create unique pieces with our expert craftsmen. From concept to completion, 
                    we bring your vision to life.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <Award className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle>Jewelry Repair & Restoration</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Professional repair services for all types of jewelry. We restore your precious 
                    pieces to their original beauty.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <Shield className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle>Jewelry Appraisal</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Certified jewelry appraisal services for insurance, estate planning, 
                    and investment purposes.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <Clock className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle>Jewelry Cleaning & Polishing</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Professional cleaning and polishing services to keep your jewelry 
                    looking as good as new.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <Users className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle>Personal Consultation</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    One-on-one consultation with our jewelry experts to help you choose 
                    the perfect piece for any occasion.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <Heart className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle>Wedding Collections</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Complete bridal jewelry sets including necklaces, earrings, bangles, 
                    and traditional pieces.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Our Location */}
        <section className="py-16 bg-muted/50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <Card>
                <CardHeader className="text-center">
                  <CardTitle className="text-2xl">Visit Our Store</CardTitle>
                  <CardDescription>
                    Experience our jewelry in person at our traditional store
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-6">
                      <div className="flex items-start space-x-4">
                        <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                          <MapPin className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                          <h3 className="font-semibold mb-2">Address</h3>
                          <p className="text-muted-foreground">
                            Gandhi Chowk, Behat<br />
                            Distt. Saharanpur, Uttar Pradesh<br />
                            247121
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start space-x-4">
                        <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                          <Clock className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                          <h3 className="font-semibold mb-2">Store Hours</h3>
                          <p className="text-muted-foreground">
                            Monday - Saturday: 10:00 AM - 8:00 PM<br />
                            Sunday: By Appointment Only
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start space-x-4">
                        <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                          <Phone className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                          <h3 className="font-semibold mb-2">Contact</h3>
                          <p className="text-muted-foreground">
                            Phone: +91 9627084571<br />
                            Email: shopmittaljewellers@gmail.com
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <Button className="w-full" asChild>
                        <Link href="https://maps.app.goo.gl/9dQnHxnC31cn8S7j6" target="_blank" rel="noopener noreferrer">
                          <MapPin className="h-4 w-4 mr-2" />
                          Get Directions
                        </Link>
                      </Button>
                      <Button variant="outline" className="w-full" asChild>
                        <Link href="tel:+919627084571">
                          <Phone className="h-4 w-4 mr-2" />
                          Call Now
                        </Link>
                      </Button>
                      <Button variant="outline" className="w-full" asChild>
                        <Link href="mailto:shopmittaljewellers@gmail.com">
                          <Mail className="h-4 w-4 mr-2" />
                          Send Email
                        </Link>
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="max-w-3xl mx-auto space-y-6">
              <h2 className="text-3xl lg:text-4xl font-bold">Ready to Find Your Perfect Jewelry?</h2>
              <p className="text-xl opacity-90">
                Join thousands of satisfied customers who trust Mittal Jewellers for their precious jewelry needs.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" variant="secondary" asChild>
                  <Link href="/products">
                    Browse Our Collection
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
                  <Link href="/contact">
                    <MessageCircle className="h-4 w-4 mr-2" />
                    Contact Us
                  </Link>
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
