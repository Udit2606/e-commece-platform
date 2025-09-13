import Link from "next/link"
import Image from "next/image"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Mail } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-muted/50 border-t">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="h-10 w-10 relative rounded-full overflow-hidden">
                <Image
                  src="/Black Gold Luxury Elegant Jewelry Logo.png"
                  alt="Mittal Jewellers Logo"
                  fill
                  className="object-contain"
                />
              </div>
              <span className="font-bold text-xl">Mittal Jewellers</span>
            </div>
            <p className="text-muted-foreground text-sm">
              Your trusted family jeweller for authentic Indian gold, silver, and diamond jewelry since 2003.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-semibold">Quick Links</h3>
            <nav className="flex flex-col space-y-2">
              <Link href="/products" className="text-muted-foreground hover:text-foreground transition-colors text-sm">
                All Products
              </Link>
              <Link
                href="/categories"
                className="text-muted-foreground hover:text-foreground transition-colors text-sm"
              >
                Categories
              </Link>
              <Link href="/deals" className="text-muted-foreground hover:text-foreground transition-colors text-sm">
                Special Deals
              </Link>
              <Link
                href="/new-arrivals"
                className="text-muted-foreground hover:text-foreground transition-colors text-sm"
              >
                New Arrivals
              </Link>
            </nav>
          </div>

          {/* Customer Service */}
          <div className="space-y-4">
            <h3 className="font-semibold">Customer Service</h3>
            <nav className="flex flex-col space-y-2">
              <Link href="/contact" className="text-muted-foreground hover:text-foreground transition-colors text-sm">
                Contact Us
              </Link>
              <Link href="/shipping" className="text-muted-foreground hover:text-foreground transition-colors text-sm">
                Shipping Info
              </Link>
              <Link href="/returns" className="text-muted-foreground hover:text-foreground transition-colors text-sm">
                Returns
              </Link>
              <Link href="/faq" className="text-muted-foreground hover:text-foreground transition-colors text-sm">
                FAQ
              </Link>
            </nav>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="font-semibold">Contact Us</h3>
            <div className="space-y-2 text-sm text-muted-foreground">
            <p>shopmittaljewellers@gmail.com</p>
            <p>+91 9627084571</p>
            <p>Gandhi Chowk, Behat, distt. Saharanpur, Uttar Pradesh, 247121</p>
            <p>Mon-Sat: 10AM-8PM IST</p>
            </div>
            <div className="flex space-x-2">
              <Input placeholder="Enter your email" className="flex-1" />
              <Button size="icon">
                <Mail className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        <div className="border-t mt-8 pt-8 text-center">
          <p className="text-muted-foreground text-sm">© 2025 Mittal Jewellers. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
