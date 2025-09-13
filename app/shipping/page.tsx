import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { 
  Truck, 
  Shield, 
  Clock, 
  MapPin, 
  Phone, 
  Mail, 
  AlertTriangle, 
  CheckCircle, 
  Package,
  CreditCard,
  RefreshCcw,
  Star
} from "lucide-react"
import Link from "next/link"

export default function ShippingPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-16 bg-gradient-to-br from-primary/10 via-background to-secondary/10">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center space-y-6">
              <h1 className="text-4xl lg:text-5xl font-bold">Shipping Information</h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Secure and insured delivery for your precious jewelry. We ensure your valuable pieces reach you safely with complete peace of mind.
              </p>
            </div>
          </div>
        </section>

        {/* Shipping Options */}
        <section className="py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Shipping Options</h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Choose the delivery option that best suits your needs
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <Card className="relative">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Truck className="h-6 w-6 text-primary" />
                    </div>
                    <Badge variant="secondary">Most Popular</Badge>
                  </div>
                  <CardTitle>Standard Delivery</CardTitle>
                  <CardDescription>
                    Safe and secure delivery for all jewelry orders
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Delivery Time</span>
                      <span className="text-sm text-muted-foreground">3-7 business days</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Cost</span>
                      <span className="text-sm text-muted-foreground">₹150 (Free above ₹10,000)</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Insurance</span>
                      <span className="text-sm text-muted-foreground">Full coverage included</span>
                    </div>
                  </div>
                  <div className="pt-4">
                    <div className="flex items-center space-x-2 text-sm text-green-600">
                      <CheckCircle className="h-4 w-4" />
                      <span>Insured delivery</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-green-600">
                      <CheckCircle className="h-4 w-4" />
                      <span>Signature required</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-green-600">
                      <CheckCircle className="h-4 w-4" />
                      <span>Tracking provided</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="relative">
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Clock className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle>Express Delivery</CardTitle>
                  <CardDescription>
                    Fast delivery for urgent jewelry needs
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Delivery Time</span>
                      <span className="text-sm text-muted-foreground">1-3 business days</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Cost</span>
                      <span className="text-sm text-muted-foreground">₹300 (Free above ₹25,000)</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Insurance</span>
                      <span className="text-sm text-muted-foreground">Full coverage included</span>
                    </div>
                  </div>
                  <div className="pt-4">
                    <div className="flex items-center space-x-2 text-sm text-green-600">
                      <CheckCircle className="h-4 w-4" />
                      <span>Priority handling</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-green-600">
                      <CheckCircle className="h-4 w-4" />
                      <span>Real-time tracking</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-green-600">
                      <CheckCircle className="h-4 w-4" />
                      <span>Same-day dispatch</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="relative">
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <MapPin className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle>Store Pickup</CardTitle>
                  <CardDescription>
                    Collect your jewelry from our store
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Ready Time</span>
                      <span className="text-sm text-muted-foreground">Same day (if ordered before 2 PM)</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Cost</span>
                      <span className="text-sm text-muted-foreground">Free</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Location</span>
                      <span className="text-sm text-muted-foreground">Gandhi Chowk, Behat</span>
                    </div>
                  </div>
                  <div className="pt-4">
                    <div className="flex items-center space-x-2 text-sm text-green-600">
                      <CheckCircle className="h-4 w-4" />
                      <span>No shipping charges</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-green-600">
                      <CheckCircle className="h-4 w-4" />
                      <span>Expert consultation</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-green-600">
                      <CheckCircle className="h-4 w-4" />
                      <span>Immediate availability</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Security & Insurance */}
        <section className="py-16 bg-muted/50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Security & Insurance</h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Your precious jewelry is protected with our comprehensive security measures
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <Card className="text-center">
                <CardHeader>
                  <div className="w-16 h-16 mx-auto rounded-full bg-primary/10 flex items-center justify-center mb-4">
                    <Shield className="h-8 w-8 text-primary" />
                  </div>
                  <CardTitle>Full Insurance</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Every jewelry piece is fully insured during transit with complete coverage.
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center">
                <CardHeader>
                  <div className="w-16 h-16 mx-auto rounded-full bg-primary/10 flex items-center justify-center mb-4">
                    <Package className="h-8 w-8 text-primary" />
                  </div>
                  <CardTitle>Secure Packaging</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Specialized jewelry boxes with tamper-proof seals and protective materials.
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center">
                <CardHeader>
                  <div className="w-16 h-16 mx-auto rounded-full bg-primary/10 flex items-center justify-center mb-4">
                    <CheckCircle className="h-8 w-8 text-primary" />
                  </div>
                  <CardTitle>Signature Required</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    All deliveries require recipient signature for maximum security.
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center">
                <CardHeader>
                  <div className="w-16 h-16 mx-auto rounded-full bg-primary/10 flex items-center justify-center mb-4">
                    <Truck className="h-8 w-8 text-primary" />
                  </div>
                  <CardTitle>Tracked Delivery</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Real-time tracking updates from dispatch to delivery confirmation.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Delivery Areas */}
        <section className="py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Delivery Areas</h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                We deliver across India with special care for your precious jewelry
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <MapPin className="h-5 w-5 mr-2 text-primary" />
                    Major Cities
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="grid grid-cols-2 gap-4">
                      <ul className="text-sm text-muted-foreground space-y-1">
                        <li>• Delhi NCR</li>
                        <li>• Mumbai</li>
                        <li>• Bangalore</li>
                        <li>• Chennai</li>
                        <li>• Kolkata</li>
                        <li>• Pune</li>
                        <li>• Hyderabad</li>
                        <li>• Ahmedabad</li>
                      </ul>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        <li>• Lucknow</li>
                        <li>• Kanpur</li>
                        <li>• Agra</li>
                        <li>• Varanasi</li>
                        <li>• Allahabad</li>
                        <li>• Meerut</li>
                        <li>• Ghaziabad</li>
                        <li>• Noida</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Truck className="h-5 w-5 mr-2 text-primary" />
                    Delivery Timeline
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                      <span className="font-medium">Same State</span>
                      <span className="text-sm text-muted-foreground">2-3 days</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                      <span className="font-medium">Neighboring States</span>
                      <span className="text-sm text-muted-foreground">3-5 days</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                      <span className="font-medium">Rest of India</span>
                      <span className="text-sm text-muted-foreground">5-7 days</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                      <span className="font-medium">Remote Areas</span>
                      <span className="text-sm text-muted-foreground">7-10 days</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Important Information */}
        <section className="py-16 bg-muted/50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Important Information</h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Please read these important details about our shipping process
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center text-green-600">
                    <CheckCircle className="h-5 w-5 mr-2" />
                    What We Do
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="h-4 w-4 text-green-600 mt-1 flex-shrink-0" />
                    <p className="text-sm">Insure every jewelry piece for full value</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="h-4 w-4 text-green-600 mt-1 flex-shrink-0" />
                    <p className="text-sm">Use specialized jewelry packaging</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="h-4 w-4 text-green-600 mt-1 flex-shrink-0" />
                    <p className="text-sm">Provide tracking information via SMS/Email</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="h-4 w-4 text-green-600 mt-1 flex-shrink-0" />
                    <p className="text-sm">Require signature confirmation</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="h-4 w-4 text-green-600 mt-1 flex-shrink-0" />
                    <p className="text-sm">Offer free delivery on orders above ₹10,000</p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center text-amber-600">
                    <AlertTriangle className="h-5 w-5 mr-2" />
                    Important Notes
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-start space-x-3">
                    <AlertTriangle className="h-4 w-4 text-amber-600 mt-1 flex-shrink-0" />
                    <p className="text-sm">Delivery times may vary during festivals</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <AlertTriangle className="h-4 w-4 text-amber-600 mt-1 flex-shrink-0" />
                    <p className="text-sm">Someone must be available to receive the package</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <AlertTriangle className="h-4 w-4 text-amber-600 mt-1 flex-shrink-0" />
                    <p className="text-sm">Valid ID required for high-value deliveries</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <AlertTriangle className="h-4 w-4 text-amber-600 mt-1 flex-shrink-0" />
                    <p className="text-sm">Inspect package before signing</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <AlertTriangle className="h-4 w-4 text-amber-600 mt-1 flex-shrink-0" />
                    <p className="text-sm">Contact us immediately if package is damaged</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Contact Support */}
        <section className="py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <Card className="max-w-4xl mx-auto">
              <CardHeader className="text-center">
                <CardTitle className="text-2xl">Need Help with Shipping?</CardTitle>
                <CardDescription>
                  Our team is here to assist you with any shipping questions or concerns
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center space-y-4">
                    <div className="w-12 h-12 mx-auto rounded-lg bg-primary/10 flex items-center justify-center">
                      <Phone className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="font-semibold">Call Us</h3>
                    <p className="text-sm text-muted-foreground">+91 9627084571</p>
                    <Button variant="outline" size="sm" asChild>
                      <Link href="tel:+919627084571">Call Now</Link>
                    </Button>
                  </div>

                  <div className="text-center space-y-4">
                    <div className="w-12 h-12 mx-auto rounded-lg bg-primary/10 flex items-center justify-center">
                      <Mail className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="font-semibold">Email Us</h3>
                    <p className="text-sm text-muted-foreground">shopmittaljewellers@gmail.com</p>
                    <Button variant="outline" size="sm" asChild>
                      <Link href="mailto:shopmittaljewellers@gmail.com">Send Email</Link>
                    </Button>
                  </div>

                  <div className="text-center space-y-4">
                    <div className="w-12 h-12 mx-auto rounded-lg bg-primary/10 flex items-center justify-center">
                      <MapPin className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="font-semibold">Visit Store</h3>
                    <p className="text-sm text-muted-foreground">Gandhi Chowk, Behat</p>
                    <Button variant="outline" size="sm" asChild>
                      <Link href="/contact">Get Directions</Link>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
