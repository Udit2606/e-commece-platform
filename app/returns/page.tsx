import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { 
  RefreshCcw, 
  Clock, 
  Shield, 
  CheckCircle, 
  AlertTriangle, 
  Package,
  CreditCard,
  Phone,
  Mail,
  FileText,
  Truck
} from "lucide-react"
import Link from "next/link"

export default function ReturnsPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-16 bg-gradient-to-br from-primary/10 via-background to-secondary/10">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center space-y-6">
              <h1 className="text-4xl lg:text-5xl font-bold">Returns & Exchanges</h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                We want you to be completely satisfied with your jewelry purchase. Our flexible return and exchange policy ensures your peace of mind.
              </p>
            </div>
          </div>
        </section>

        {/* Return Policy Overview */}
        <section className="py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              <Card className="text-center">
                <CardHeader>
                  <div className="w-16 h-16 mx-auto rounded-full bg-green-100 flex items-center justify-center mb-4">
                    <RefreshCcw className="h-8 w-8 text-green-600" />
                  </div>
                  <CardTitle>7-Day Returns</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Return unused jewelry in original condition within 7 days of delivery
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center">
                <CardHeader>
                  <div className="w-16 h-16 mx-auto rounded-full bg-blue-100 flex items-center justify-center mb-4">
                    <Package className="h-8 w-8 text-blue-600" />
                  </div>
                  <CardTitle>30-Day Exchange</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Exchange for another piece of equal or higher value within 30 days
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center">
                <CardHeader>
                  <div className="w-16 h-16 mx-auto rounded-full bg-purple-100 flex items-center justify-center mb-4">
                    <Shield className="h-8 w-8 text-purple-600" />
                  </div>
                  <CardTitle>Full Refund</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Complete refund to original payment method for eligible returns
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Detailed Policy */}
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold text-center mb-12">Return Policy Details</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Return Conditions */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <CheckCircle className="h-5 w-5 mr-2 text-green-600" />
                      Return Conditions
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <h4 className="font-semibold">Eligible for Return:</h4>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        <li>• Unused jewelry in original condition</li>
                        <li>• Original packaging and certificates included</li>
                        <li>• Return request within 7 days of delivery</li>
                        <li>• Original receipt and documentation</li>
                      </ul>
                    </div>
                    <Separator />
                    <div className="space-y-2">
                      <h4 className="font-semibold text-red-600">Not Eligible for Return:</h4>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        <li>• Custom-made or personalized jewelry</li>
                        <li>• Damaged or altered items</li>
                        <li>• Items without original packaging</li>
                        <li>• Special orders or made-to-order pieces</li>
                      </ul>
                    </div>
                  </CardContent>
                </Card>

                {/* Exchange Policy */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <RefreshCcw className="h-5 w-5 mr-2 text-blue-600" />
                      Exchange Policy
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <h4 className="font-semibold">Exchange Options:</h4>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        <li>• Exchange within 30 days of purchase</li>
                        <li>• Equal or higher value items only</li>
                        <li>• Subject to availability</li>
                        <li>• Original condition required</li>
                      </ul>
                    </div>
                    <Separator />
                    <div className="space-y-2">
                      <h4 className="font-semibold">Exchange Process:</h4>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        <li>• Contact us to initiate exchange</li>
                        <li>• Visit our store for in-person exchange</li>
                        <li>• Pay difference for higher value items</li>
                        <li>• Receive new item immediately</li>
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Return Process */}
        <section className="py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold text-center mb-12">How to Return or Exchange</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card className="text-center">
                  <CardHeader>
                    <div className="w-12 h-12 mx-auto rounded-full bg-primary/10 flex items-center justify-center mb-4">
                      <span className="text-primary font-bold text-lg">1</span>
                    </div>
                    <CardTitle className="text-lg">Contact Us</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      Call us or email with your order number and reason for return
                    </p>
                  </CardContent>
                </Card>

                <Card className="text-center">
                  <CardHeader>
                    <div className="w-12 h-12 mx-auto rounded-full bg-primary/10 flex items-center justify-center mb-4">
                      <span className="text-primary font-bold text-lg">2</span>
                    </div>
                    <CardTitle className="text-lg">Get Approval</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      We'll review your request and provide return authorization
                    </p>
                  </CardContent>
                </Card>

                <Card className="text-center">
                  <CardHeader>
                    <div className="w-12 h-12 mx-auto rounded-full bg-primary/10 flex items-center justify-center mb-4">
                      <span className="text-primary font-bold text-lg">3</span>
                    </div>
                    <CardTitle className="text-lg">Package Item</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      Pack the item securely with all original packaging and documents
                    </p>
                  </CardContent>
                </Card>

                <Card className="text-center">
                  <CardHeader>
                    <div className="w-12 h-12 mx-auto rounded-full bg-primary/10 flex items-center justify-center mb-4">
                      <span className="text-primary font-bold text-lg">4</span>
                    </div>
                    <CardTitle className="text-lg">Return/Exchange</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      Visit our store or ship the item back for processing
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Important Notes */}
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <AlertTriangle className="h-5 w-5 mr-2 text-amber-600" />
                    Important Notes
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-3">
                      <h4 className="font-semibold">Return Timeline:</h4>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        <li>• Returns: 7 days from delivery date</li>
                        <li>• Exchanges: 30 days from purchase date</li>
                        <li>• Processing: 3-5 business days</li>
                        <li>• Refund: 5-7 business days after approval</li>
                      </ul>
                    </div>
                    <div className="space-y-3">
                      <h4 className="font-semibold">Required Documents:</h4>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        <li>• Original purchase receipt</li>
                        <li>• Jewelry certification documents</li>
                        <li>• Return authorization number</li>
                        <li>• Valid ID for verification</li>
                      </ul>
                    </div>
                  </div>
                  
                  <Separator />
                  
                  <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                    <div className="flex items-start">
                      <AlertTriangle className="h-5 w-5 text-amber-600 mt-0.5 mr-3 flex-shrink-0" />
                      <div>
                        <h4 className="font-semibold text-amber-800">Special Considerations:</h4>
                        <p className="text-sm text-amber-700 mt-1">
                          Custom-made jewelry, engraved pieces, and special orders are non-returnable. 
                          Please ensure you're completely satisfied with your choice before finalizing custom orders.
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Contact Information */}
        <section className="py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl font-bold mb-8">Need Help with Returns?</h2>
              <p className="text-lg text-muted-foreground mb-8">
                Our customer service team is here to help you with any return or exchange questions.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card>
                  <CardContent className="pt-6">
                    <div className="w-12 h-12 mx-auto rounded-full bg-primary/10 flex items-center justify-center mb-4">
                      <Phone className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="font-semibold mb-2">Call Us</h3>
                    <p className="text-sm text-muted-foreground mb-3">
                      Speak directly with our jewelry experts
                    </p>
                    <p className="font-mono text-sm">+91 9627084571</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="pt-6">
                    <div className="w-12 h-12 mx-auto rounded-full bg-primary/10 flex items-center justify-center mb-4">
                      <Mail className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="font-semibold mb-2">Email Us</h3>
                    <p className="text-sm text-muted-foreground mb-3">
                      Send us your return request details
                    </p>
                    <p className="font-mono text-sm">shopmittaljewellers@gmail.com</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="pt-6">
                    <div className="w-12 h-12 mx-auto rounded-full bg-primary/10 flex items-center justify-center mb-4">
                      <Truck className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="font-semibold mb-2">Visit Store</h3>
                    <p className="text-sm text-muted-foreground mb-3">
                      In-person returns and exchanges
                    </p>
                    <p className="text-sm">Gandhi Chowk, Behat<br />Saharanpur, UP 247121</p>
                  </CardContent>
                </Card>
              </div>

              <div className="mt-8">
                <Button asChild size="lg">
                  <Link href="/contact">
                    Contact Us Now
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
