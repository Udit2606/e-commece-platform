"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import { 
  CreditCard, 
  MapPin, 
  Phone, 
  Mail, 
  CheckCircle, 
  ArrowLeft,
  ShoppingBag,
  Truck,
  Shield
} from "lucide-react"
import { useCart } from "@/contexts/cart-context"
import { formatIndianCurrency } from "@/lib/utils"
import Image from "next/image"
import Link from "next/link"

export default function CheckoutPage() {
  const { state, clearCart } = useCart()
  const [isProcessing, setIsProcessing] = useState(false)
  const [orderPlaced, setOrderPlaced] = useState(false)
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    paymentMethod: "cod",
    specialInstructions: "",
    // Card payment fields
    cardNumber: "",
    cardName: "",
    expiryDate: "",
    cvv: "",
    cardType: "",
    // UPI and Net Banking fields
    upiId: "",
    bankName: ""
  })

  const detectCardType = (cardNumber: string) => {
    const cleaned = cardNumber.replace(/\s/g, "")
    if (cleaned.startsWith("4")) return "visa"
    if (cleaned.startsWith("5") || cleaned.startsWith("2")) return "mastercard"
    if (cleaned.startsWith("3")) return "amex"
    if (cleaned.startsWith("6")) return "discover"
    return "unknown"
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    let formattedValue = value

    // Format card number with spaces
    if (name === "cardNumber") {
      const cleaned = value.replace(/\s/g, "")
      formattedValue = cleaned.replace(/(.{4})/g, "$1 ").trim()
      if (formattedValue.length > 19) formattedValue = formattedValue.substring(0, 19)
      
      // Detect card type
      const cardType = detectCardType(formattedValue)
      setFormData(prev => ({ ...prev, [name]: formattedValue, cardType }))
      return
    }
    
    // Format expiry date
    if (name === "expiryDate") {
      formattedValue = value.replace(/\D/g, "").replace(/(.{2})/, "$1/")
    }

    setFormData(prev => ({ ...prev, [name]: formattedValue }))
  }

  const handlePlaceOrder = async () => {
    if (state.items.length === 0) return
    
    setIsProcessing(true)
    
    // Simulate order processing
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    // Clear cart and show success
    await clearCart()
    setOrderPlaced(true)
    setIsProcessing(false)
  }

  if (orderPlaced) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center py-16">
          <div className="max-w-md mx-auto text-center space-y-6">
            <div className="w-20 h-20 mx-auto rounded-full bg-green-100 flex items-center justify-center">
              <CheckCircle className="h-10 w-10 text-green-600" />
            </div>
            <div className="space-y-2">
              <h1 className="text-3xl font-bold">Order Placed Successfully!</h1>
              <p className="text-muted-foreground">
                Thank you for your order. We'll contact you soon to confirm the details.
              </p>
            </div>
            <div className="space-y-4">
              <Button asChild className="w-full">
                <Link href="/products">Continue Shopping</Link>
              </Button>
              <Button variant="outline" asChild className="w-full">
                <Link href="/">Back to Home</Link>
              </Button>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  if (state.items.length === 0) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center py-16">
          <div className="max-w-md mx-auto text-center space-y-6">
            <div className="w-20 h-20 mx-auto rounded-full bg-muted flex items-center justify-center">
              <ShoppingBag className="h-10 w-10 text-muted-foreground" />
            </div>
            <div className="space-y-2">
              <h1 className="text-3xl font-bold">Your cart is empty</h1>
              <p className="text-muted-foreground">
                Add some products to your cart before checking out.
              </p>
            </div>
            <Button asChild>
              <Link href="/products">Browse Products</Link>
            </Button>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 py-8">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            {/* Header */}
            <div className="mb-8">
              <Button variant="ghost" asChild className="mb-4">
                <Link href="/cart">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to Cart
                </Link>
              </Button>
              <h1 className="text-3xl font-bold">Checkout</h1>
              <p className="text-muted-foreground">Complete your jewelry purchase</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Checkout Form */}
              <div className="space-y-6">
                {/* Contact Information */}
                <Card>
                  <CardHeader>
                    <CardTitle>Contact Information</CardTitle>
                    <CardDescription>We'll use this information to contact you about your order</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="firstName">First Name *</Label>
                        <Input
                          id="firstName"
                          name="firstName"
                          value={formData.firstName}
                          onChange={handleInputChange}
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="lastName">Last Name *</Label>
                        <Input
                          id="lastName"
                          name="lastName"
                          value={formData.lastName}
                          onChange={handleInputChange}
                          required
                        />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="email">Email *</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="phone">Phone Number *</Label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                  </CardContent>
                </Card>

                {/* Shipping Address */}
                <Card>
                  <CardHeader>
                    <CardTitle>Shipping Address</CardTitle>
                    <CardDescription>Where should we deliver your jewelry?</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <Label htmlFor="address">Address *</Label>
                      <Textarea
                        id="address"
                        name="address"
                        value={formData.address}
                        onChange={handleInputChange}
                        required
                        rows={3}
                      />
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                      <div>
                        <Label htmlFor="city">City *</Label>
                        <Input
                          id="city"
                          name="city"
                          value={formData.city}
                          onChange={handleInputChange}
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="state">State *</Label>
                        <Input
                          id="state"
                          name="state"
                          value={formData.state}
                          onChange={handleInputChange}
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="pincode">Pincode *</Label>
                        <Input
                          id="pincode"
                          name="pincode"
                          value={formData.pincode}
                          onChange={handleInputChange}
                          required
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Payment Method */}
                <Card>
                  <CardHeader>
                    <CardTitle>Payment Method</CardTitle>
                    <CardDescription>Choose how you'd like to pay</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      {/* Credit/Debit Card Option */}
                      <label className="flex items-center space-x-3 p-4 border rounded-lg cursor-pointer hover:bg-muted/50">
                        <input
                          type="radio"
                          name="paymentMethod"
                          value="card"
                          checked={formData.paymentMethod === "card"}
                          onChange={handleInputChange}
                          className="h-4 w-4"
                        />
                        <div className="flex items-center space-x-3">
                          <CreditCard className="h-5 w-5" />
                          <div>
                            <div className="font-medium">Credit/Debit Card</div>
                            <div className="text-sm text-muted-foreground">Pay securely with your card</div>
                          </div>
                        </div>
                      </label>

                      {/* UPI Option */}
                      <label className="flex items-center space-x-3 p-4 border rounded-lg cursor-pointer hover:bg-muted/50">
                        <input
                          type="radio"
                          name="paymentMethod"
                          value="upi"
                          checked={formData.paymentMethod === "upi"}
                          onChange={handleInputChange}
                          className="h-4 w-4"
                        />
                        <div className="flex items-center space-x-3">
                          <div className="h-5 w-5 bg-gradient-to-r from-blue-500 to-purple-600 rounded flex items-center justify-center">
                            <span className="text-white text-xs font-bold">UPI</span>
                          </div>
                          <div>
                            <div className="font-medium">UPI Payment</div>
                            <div className="text-sm text-muted-foreground">Pay with PhonePe, Google Pay, Paytm</div>
                          </div>
                        </div>
                      </label>

                      {/* Net Banking Option */}
                      <label className="flex items-center space-x-3 p-4 border rounded-lg cursor-pointer hover:bg-muted/50">
                        <input
                          type="radio"
                          name="paymentMethod"
                          value="netbanking"
                          checked={formData.paymentMethod === "netbanking"}
                          onChange={handleInputChange}
                          className="h-4 w-4"
                        />
                        <div className="flex items-center space-x-3">
                          <div className="h-5 w-5 bg-gradient-to-r from-green-500 to-blue-600 rounded flex items-center justify-center">
                            <span className="text-white text-xs font-bold">NB</span>
                          </div>
                          <div>
                            <div className="font-medium">Net Banking</div>
                            <div className="text-sm text-muted-foreground">Pay through your bank account</div>
                          </div>
                        </div>
                      </label>

                      {/* Cash on Delivery Option */}
                      <label className="flex items-center space-x-3 p-4 border rounded-lg cursor-pointer hover:bg-muted/50">
                        <input
                          type="radio"
                          name="paymentMethod"
                          value="cod"
                          checked={formData.paymentMethod === "cod"}
                          onChange={handleInputChange}
                          className="h-4 w-4"
                        />
                        <div className="flex items-center space-x-3">
                          <div className="h-5 w-5 bg-gradient-to-r from-orange-500 to-red-600 rounded flex items-center justify-center">
                            <span className="text-white text-xs font-bold">₹</span>
                          </div>
                          <div>
                            <div className="font-medium">Cash on Delivery</div>
                            <div className="text-sm text-muted-foreground">Pay when your order arrives</div>
                          </div>
                        </div>
                      </label>
                    </div>

                    {/* Card Payment Form */}
                    {formData.paymentMethod === "card" && (
                      <div className="mt-6 p-4 border rounded-lg bg-muted/30 space-y-4">
                        <h4 className="font-medium text-sm">Card Details</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="cardNumber">Card Number</Label>
                            <div className="relative">
                              <Input
                                id="cardNumber"
                                name="cardNumber"
                                placeholder="1234 5678 9012 3456"
                                value={formData.cardNumber}
                                onChange={handleInputChange}
                                maxLength={19}
                                className="pr-12"
                              />
                              {formData.cardType !== "unknown" && formData.cardNumber.length > 0 && (
                                <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                                  {formData.cardType === "visa" && (
                                    <div className="w-6 h-4 bg-blue-600 rounded text-white text-xs flex items-center justify-center font-bold">
                                      V
                                    </div>
                                  )}
                                  {formData.cardType === "mastercard" && (
                                    <div className="w-6 h-4 bg-red-600 rounded text-white text-xs flex items-center justify-center font-bold">
                                      M
                                    </div>
                                  )}
                                  {formData.cardType === "amex" && (
                                    <div className="w-6 h-4 bg-green-600 rounded text-white text-xs flex items-center justify-center font-bold">
                                      A
                                    </div>
                                  )}
                                </div>
                              )}
                            </div>
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="cardName">Name on Card</Label>
                            <Input
                              id="cardName"
                              name="cardName"
                              placeholder="John Doe"
                              value={formData.cardName}
                              onChange={handleInputChange}
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="expiryDate">Expiry Date</Label>
                            <Input
                              id="expiryDate"
                              name="expiryDate"
                              placeholder="MM/YY"
                              value={formData.expiryDate}
                              onChange={handleInputChange}
                              maxLength={5}
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="cvv">CVV</Label>
                            <Input
                              id="cvv"
                              name="cvv"
                              placeholder="123"
                              value={formData.cvv}
                              onChange={handleInputChange}
                              maxLength={4}
                              type="password"
                            />
                          </div>
                        </div>
                        <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                          <Shield className="h-4 w-4" />
                          <span>Your payment information is secure and encrypted</span>
                        </div>
                      </div>
                    )}

                    {/* UPI Payment Info */}
                    {formData.paymentMethod === "upi" && (
                      <div className="mt-6 p-4 border rounded-lg bg-muted/30 space-y-4">
                        <h4 className="font-medium text-sm">UPI Payment</h4>
                        <div className="space-y-2">
                          <Label htmlFor="upiId">UPI ID</Label>
                          <Input
                            id="upiId"
                            name="upiId"
                            placeholder="yourname@paytm"
                            value={formData.upiId || ""}
                            onChange={handleInputChange}
                          />
                        </div>
                        <div className="text-xs text-muted-foreground">
                          <p>You will be redirected to your UPI app to complete the payment</p>
                        </div>
                      </div>
                    )}

                    {/* Net Banking Info */}
                    {formData.paymentMethod === "netbanking" && (
                      <div className="mt-6 p-4 border rounded-lg bg-muted/30 space-y-4">
                        <h4 className="font-medium text-sm">Net Banking</h4>
                        <div className="space-y-2">
                          <Label htmlFor="bankName">Select Bank</Label>
                          <select
                            id="bankName"
                            name="bankName"
                            value={formData.bankName || ""}
                            onChange={handleInputChange}
                            className="w-full px-3 py-2 border border-input rounded-md bg-background"
                          >
                            <option value="">Select your bank</option>
                            <option value="sbi">State Bank of India</option>
                            <option value="hdfc">HDFC Bank</option>
                            <option value="icici">ICICI Bank</option>
                            <option value="axis">Axis Bank</option>
                            <option value="kotak">Kotak Mahindra Bank</option>
                            <option value="pnb">Punjab National Bank</option>
                            <option value="bob">Bank of Baroda</option>
                            <option value="canara">Canara Bank</option>
                          </select>
                        </div>
                        <div className="text-xs text-muted-foreground">
                          <p>You will be redirected to your bank's secure payment page</p>
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>

                {/* Special Instructions */}
                <Card>
                  <CardHeader>
                    <CardTitle>Special Instructions</CardTitle>
                    <CardDescription>Any special requests for your order?</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Textarea
                      name="specialInstructions"
                      value={formData.specialInstructions}
                      onChange={handleInputChange}
                      placeholder="e.g., Preferred delivery time, gift wrapping, etc."
                      rows={3}
                    />
                  </CardContent>
                </Card>
              </div>

              {/* Order Summary */}
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Order Summary</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {/* Order Items */}
                    <div className="space-y-4">
                      {state.items.map((item) => (
                        <div key={item.id} className="flex gap-4">
                          <div className="relative w-16 h-16 rounded-md overflow-hidden bg-muted">
                            <Image
                              src={item.product.image_url || "/placeholder.svg?height=64&width=64"}
                              alt={item.product.name}
                              fill
                              className="object-cover"
                            />
                          </div>
                          <div className="flex-1 space-y-1">
                            <h4 className="font-medium text-sm">{item.product.name}</h4>
                            <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
                            <p className="font-semibold text-sm">
                              {formatIndianCurrency(item.product.price * item.quantity)}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>

                    <Separator />

                    {/* Order Totals */}
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Subtotal</span>
                        <span>{formatIndianCurrency(state.total)}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Shipping</span>
                        <span className="text-green-600">Free</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>GST (18%)</span>
                        <span>{formatIndianCurrency(state.total * 0.18)}</span>
                      </div>
                      <Separator />
                      <div className="flex justify-between font-semibold text-lg">
                        <span>Total</span>
                        <span>{formatIndianCurrency(state.total * 1.18)}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Security & Trust */}
                <Card>
                  <CardContent className="pt-6">
                    <div className="space-y-4">
                      <div className="flex items-center space-x-3">
                        <Shield className="h-5 w-5 text-green-600" />
                        <div>
                          <div className="font-medium">Secure Checkout</div>
                          <div className="text-sm text-muted-foreground">Your information is safe with us</div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Truck className="h-5 w-5 text-blue-600" />
                        <div>
                          <div className="font-medium">Free Shipping</div>
                          <div className="text-sm text-muted-foreground">On all orders above ₹10,000</div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Place Order Button */}
                <Button 
                  onClick={handlePlaceOrder}
                  disabled={isProcessing || !formData.firstName || !formData.lastName || !formData.email || !formData.phone || !formData.address || !formData.city || !formData.state || !formData.pincode}
                  className="w-full"
                  size="lg"
                >
                  {isProcessing ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Processing Order...
                    </>
                  ) : (
                    <>
                      Place Order - {formatIndianCurrency(state.total * 1.18)}
                    </>
                  )}
                </Button>

                {/* Contact Info */}
                <Card>
                  <CardContent className="pt-6">
                    <div className="space-y-3">
                      <h4 className="font-semibold">Need Help?</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex items-center space-x-2">
                          <Phone className="h-4 w-4 text-muted-foreground" />
                          <span>+91 9627084571</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Mail className="h-4 w-4 text-muted-foreground" />
                          <span>shopmittaljewellers@gmail.com</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <MapPin className="h-4 w-4 text-muted-foreground" />
                          <span>Gandhi Chowk, Behat, Saharanpur, UP 247121</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
