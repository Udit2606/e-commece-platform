import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Badge } from "@/components/ui/badge"
import { HelpCircle, Phone, Mail, MessageCircle, Star, Shield, Truck, RotateCcw } from "lucide-react"
import Link from "next/link"

export default function FAQPage() {
  const faqData = [
    {
      category: "General",
      questions: [
        {
          question: "What types of jewelry do you offer?",
          answer: "We offer a wide range of jewelry including Gold Jewelry (22K), Diamond Jewelry, Silver Jewelry, Pearl Jewelry, Bridal Jewelry, Temple Jewelry, Men's Jewelry, and Kids Jewelry. All our pieces are authentic and hallmarked."
        },
        {
          question: "Are your jewelry pieces authentic and certified?",
          answer: "Yes, all our jewelry pieces are 100% authentic and BIS (Bureau of Indian Standards) hallmarked. We provide certification for gold purity and diamond authenticity. Our gold is 22K pure and all diamonds are certified."
        },
        {
          question: "Do you offer custom jewelry designs?",
          answer: "Yes, we specialize in custom jewelry designs. Our expert craftsmen can create unique pieces based on your requirements. Contact our experts at +91 9627084571 or email shopmittaljewellers@gmail.com for personalized consultations."
        }
      ]
    },
    {
      category: "Orders & Shipping",
      questions: [
        {
          question: "How do I place an order?",
          answer: "You can place an order by calling us at +91 9627084571, emailing shopmittaljewellers@gmail.com, or visiting our store in Gandhi Chowk, Behat, Saharanpur. We also offer online consultation and ordering services."
        },
        {
          question: "What are your shipping options?",
          answer: "We offer secure, insured delivery for all jewelry orders. Free delivery on orders above ₹10,000. Estimated delivery time is 3-7 business days. All jewelry is carefully packaged and insured during transit."
        },
        {
          question: "Do you ship internationally?",
          answer: "Currently, we primarily serve customers in India. For international shipping inquiries, please contact our customer service team at +91 9627084571 or shopmittaljewellers@gmail.com for special arrangements."
        }
      ]
    },
    {
      category: "Payment & Pricing",
      questions: [
        {
          question: "What payment methods do you accept?",
          answer: "We accept UPI, Credit/Debit Cards, Net Banking, and Cash on Delivery (for select areas). We also offer flexible payment plans for high-value purchases. Contact us for more payment options."
        },
        {
          question: "Are your prices competitive?",
          answer: "Yes, we offer competitive pricing with transparent gold rates. Our prices are based on current market rates plus making charges. We provide detailed price breakdowns for all jewelry pieces."
        },
        {
          question: "Do you offer installment plans?",
          answer: "Yes, we offer flexible installment plans for purchases above ₹50,000. Contact our sales team at +91 9627084571 to discuss available payment options and terms."
        }
      ]
    },
    {
      category: "Returns & Exchanges",
      questions: [
        {
          question: "What is your return policy?",
          answer: "We offer a 7-day return policy for unused jewelry in original condition. Custom-made pieces are non-returnable. All returns must be accompanied by original receipt and certification documents."
        },
        {
          question: "Do you offer exchange services?",
          answer: "Yes, we offer a 30-day exchange policy. You can exchange your jewelry for another piece of equal or higher value. Exchange is subject to availability and condition of the original piece."
        },
        {
          question: "What if I'm not satisfied with my purchase?",
          answer: "Customer satisfaction is our priority. If you're not satisfied with your purchase, please contact us within 7 days. We'll work with you to resolve any issues or provide a suitable solution."
        }
      ]
    },
    {
      category: "Care & Maintenance",
      questions: [
        {
          question: "How should I care for my jewelry?",
          answer: "Store jewelry in a dry place, avoid contact with perfumes and cosmetics, clean regularly with a soft cloth, and remove jewelry before swimming or exercising. We provide detailed care instructions with each purchase."
        },
        {
          question: "Do you offer jewelry cleaning services?",
          answer: "Yes, we offer professional jewelry cleaning and polishing services at our store. We also provide free cleaning for jewelry purchased from us. Contact us to schedule a cleaning appointment."
        },
        {
          question: "Can you resize rings?",
          answer: "Yes, we offer ring resizing services for most ring types. Resizing is done by our expert craftsmen and may take 3-5 business days. Contact us for resizing inquiries and pricing."
        }
      ]
    }
  ]

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-16 bg-gradient-to-br from-primary/10 via-background to-secondary/10">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center space-y-6">
              <div className="flex items-center justify-center space-x-2">
                <HelpCircle className="h-8 w-8 text-primary" />
                <h1 className="text-4xl lg:text-5xl font-bold">Frequently Asked Questions</h1>
              </div>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Find answers to common questions about our jewelry, services, and policies. Can't find what you're looking for? Contact our experts!
              </p>
            </div>
          </div>
        </section>

        {/* FAQ Sections */}
        <section className="py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto space-y-12">
              {faqData.map((category, categoryIndex) => (
                <div key={categoryIndex} className="space-y-6">
                  <div className="text-center">
                    <h2 className="text-2xl font-bold mb-2">{category.category}</h2>
                    <div className="w-24 h-1 bg-primary mx-auto rounded"></div>
                  </div>
                  
                  <Accordion type="single" collapsible className="space-y-4">
                    {category.questions.map((faq, faqIndex) => (
                      <AccordionItem key={faqIndex} value={`item-${categoryIndex}-${faqIndex}`} className="border rounded-lg">
                        <AccordionTrigger className="px-6 py-4 text-left hover:no-underline">
                          <span className="font-semibold">{faq.question}</span>
                        </AccordionTrigger>
                        <AccordionContent className="px-6 pb-4 text-muted-foreground">
                          {faq.answer}
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Support */}
        <section className="py-16 bg-muted/50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <Card>
                <CardHeader className="text-center">
                  <CardTitle className="text-2xl">Still Have Questions?</CardTitle>
                  <CardDescription>
                    Our jewelry experts are here to help you with any questions or concerns
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="text-center space-y-4">
                      <div className="w-16 h-16 mx-auto rounded-full bg-primary/10 flex items-center justify-center">
                        <Phone className="h-8 w-8 text-primary" />
                      </div>
                      <h3 className="font-semibold">Call Us</h3>
                      <p className="text-sm text-muted-foreground">Speak directly with our experts</p>
                      <p className="font-bold text-primary">+91 9627084571</p>
                      <Button asChild>
                        <Link href="tel:+919627084571">
                          <Phone className="h-4 w-4 mr-2" />
                          Call Now
                        </Link>
                      </Button>
                    </div>

                    <div className="text-center space-y-4">
                      <div className="w-16 h-16 mx-auto rounded-full bg-primary/10 flex items-center justify-center">
                        <Mail className="h-8 w-8 text-primary" />
                      </div>
                      <h3 className="font-semibold">Email Us</h3>
                      <p className="text-sm text-muted-foreground">Send us your questions</p>
                      <p className="font-bold text-primary">shopmittaljewellers@gmail.com</p>
                      <Button variant="outline" asChild>
                        <Link href="mailto:shopmittaljewellers@gmail.com">
                          <Mail className="h-4 w-4 mr-2" />
                          Send Email
                        </Link>
                      </Button>
                    </div>

                    <div className="text-center space-y-4">
                      <div className="w-16 h-16 mx-auto rounded-full bg-primary/10 flex items-center justify-center">
                        <MessageCircle className="h-8 w-8 text-primary" />
                      </div>
                      <h3 className="font-semibold">Visit Store</h3>
                      <p className="text-sm text-muted-foreground">Meet our experts in person</p>
                      <p className="font-bold text-primary">Gandhi Chowk, Behat</p>
                      <Button variant="outline" asChild>
                        <Link href="/contact">
                          <MessageCircle className="h-4 w-4 mr-2" />
                          Contact Us
                        </Link>
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Why Choose Mittal Jewellers?</h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                We've been serving customers with authentic jewelry and exceptional service since 1985
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 mx-auto rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <Shield className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Authentic & Certified</h3>
                <p className="text-muted-foreground">BIS hallmarked gold and certified diamonds</p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 mx-auto rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <Star className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Expert Craftsmanship</h3>
                <p className="text-muted-foreground">40+ years of jewelry making experience</p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 mx-auto rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <Truck className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Secure Delivery</h3>
                <p className="text-muted-foreground">Insured delivery for all jewelry orders</p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 mx-auto rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <RotateCcw className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Easy Exchange</h3>
                <p className="text-muted-foreground">30-day exchange policy for your peace of mind</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
