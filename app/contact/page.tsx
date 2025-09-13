import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Phone, Mail, MapPin, Clock, MessageCircle, Star, Users, Award } from "lucide-react"
import Link from "next/link"

export default function ContactPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-16 bg-gradient-to-br from-primary/10 via-background to-secondary/10">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center space-y-6">
              <h1 className="text-4xl lg:text-5xl font-bold">Contact Our Jewelry Experts</h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Get personalized guidance from our experienced jewelry consultants. We're here to help you find the perfect piece for every occasion.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Methods */}
        <section className="py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
              {/* Phone Contact */}
              <Card className="text-center">
                <CardHeader>
                  <div className="w-16 h-16 mx-auto rounded-full bg-primary/10 flex items-center justify-center mb-4">
                    <Phone className="h-8 w-8 text-primary" />
                  </div>
                  <CardTitle>Call Us</CardTitle>
                  <CardDescription>Speak directly with our jewelry experts</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <p className="text-2xl font-bold text-primary">+91 9627084571</p>
                    <p className="text-sm text-muted-foreground">Mon-Sat: 10AM-8PM IST</p>
                    <Button className="w-full mt-4">
                      <Phone className="h-4 w-4 mr-2" />
                      Call Now
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Email Contact */}
              <Card className="text-center">
                <CardHeader>
                  <div className="w-16 h-16 mx-auto rounded-full bg-primary/10 flex items-center justify-center mb-4">
                    <Mail className="h-8 w-8 text-primary" />
                  </div>
                  <CardTitle>Email Us</CardTitle>
                  <CardDescription>Send us your requirements and questions</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <p className="text-lg font-semibold">shopmittaljewellers@gmail.com</p>
                    <p className="text-sm text-muted-foreground">Response within 2 hours</p>
                    <Button variant="outline" className="w-full mt-4">
                      <Mail className="h-4 w-4 mr-2" />
                      Send Email
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Visit Store */}
              <Card className="text-center">
                <CardHeader>
                  <div className="w-16 h-16 mx-auto rounded-full bg-primary/10 flex items-center justify-center mb-4">
                    <MapPin className="h-8 w-8 text-primary" />
                  </div>
                  <CardTitle>Visit Store</CardTitle>
                  <CardDescription>Experience our jewelry in person</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <p className="text-lg font-semibold">Gandhi Chowk, Behat</p>
                    <p className="text-sm text-muted-foreground">Distt. Saharanpur, Uttar Pradesh, 247121</p>
                    <p className="text-xs text-muted-foreground">By appointment only</p>
                    <Button variant="outline" className="w-full mt-4" asChild>
                      <Link href="https://maps.app.goo.gl/9dQnHxnC31cn8S7j6" target="_blank" rel="noopener noreferrer">
                        <MapPin className="h-4 w-4 mr-2" />
                        Get Directions
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Contact Form */}
            <div className="max-w-2xl mx-auto">
              <Card>
                <CardHeader className="text-center">
                  <CardTitle className="text-2xl">Send us a Message</CardTitle>
                  <CardDescription>
                    Fill out the form below and our experts will get back to you within 2 hours
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="name" className="block text-sm font-medium mb-2">
                          Full Name *
                        </label>
                        <Input id="name" placeholder="Enter your full name" required />
                      </div>
                      <div>
                        <label htmlFor="phone" className="block text-sm font-medium mb-2">
                          Phone Number *
                        </label>
                        <Input id="phone" placeholder="+91 9627084571" required />
                      </div>
                    </div>
                    
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium mb-2">
                        Email Address *
                      </label>
                      <Input id="email" type="email" placeholder="your@email.com" required />
                    </div>

                    <div>
                      <label htmlFor="jewelry-type" className="block text-sm font-medium mb-2">
                        Jewelry Type Interest
                      </label>
                      <select 
                        id="jewelry-type" 
                        className="w-full px-3 py-2 border border-input bg-background rounded-md text-sm"
                      >
                        <option value="">Select jewelry type</option>
                        <option value="gold">Gold Jewelry</option>
                        <option value="diamond">Diamond Jewelry</option>
                        <option value="silver">Silver Jewelry</option>
                        <option value="pearl">Pearl Jewelry</option>
                        <option value="bridal">Bridal Jewelry</option>
                        <option value="temple">Temple Jewelry</option>
                        <option value="mens">Men's Jewelry</option>
                        <option value="kids">Kids Jewelry</option>
                        <option value="custom">Custom Design</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="budget" className="block text-sm font-medium mb-2">
                        Budget Range
                      </label>
                      <select 
                        id="budget" 
                        className="w-full px-3 py-2 border border-input bg-background rounded-md text-sm"
                      >
                        <option value="">Select budget range</option>
                        <option value="under-25k">Under ₹25,000</option>
                        <option value="25k-50k">₹25,000 - ₹50,000</option>
                        <option value="50k-1l">₹50,000 - ₹1,00,000</option>
                        <option value="1l-2l">₹1,00,000 - ₹2,00,000</option>
                        <option value="above-2l">Above ₹2,00,000</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-sm font-medium mb-2">
                        Message *
                      </label>
                      <Textarea 
                        id="message" 
                        placeholder="Tell us about your jewelry requirements, occasion, or any specific questions..."
                        rows={4}
                        required
                      />
                    </div>

                    <Button type="submit" className="w-full" size="lg">
                      <MessageCircle className="h-4 w-4 mr-2" />
                      Send Message to Expert
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Why Choose Our Experts */}
        <section className="py-16 bg-muted/50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Why Choose Our Jewelry Experts?</h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Our experienced consultants have helped thousands of customers find their perfect jewelry pieces
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 mx-auto rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <Users className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">50,000+</h3>
                <p className="text-muted-foreground">Happy Customers</p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 mx-auto rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <Award className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">40+ Years</h3>
                <p className="text-muted-foreground">Industry Experience</p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 mx-auto rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <Star className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">4.9/5</h3>
                <p className="text-muted-foreground">Customer Rating</p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 mx-auto rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <Clock className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">2 Hours</h3>
                <p className="text-muted-foreground">Response Time</p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="max-w-3xl mx-auto space-y-6">
              <h2 className="text-3xl lg:text-4xl font-bold">Ready to Find Your Perfect Jewelry?</h2>
              <p className="text-xl opacity-90">
                Our experts are standing by to help you discover the jewelry piece that's perfect for your special occasion.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" variant="secondary" asChild>
                  <Link href="/products">
                    Browse Our Collection
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
                  <Link href="tel:+919627084571">
                    <Phone className="h-4 w-4 mr-2" />
                    Call Now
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
