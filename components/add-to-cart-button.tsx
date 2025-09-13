"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { ShoppingCart, Check, Loader2 } from "lucide-react"
import { useCart } from "@/contexts/cart-context"
import type { Product } from "@/lib/types"
import { cn } from "@/lib/utils"

interface AddToCartButtonProps {
  product: Product
  quantity?: number
  className?: string
  variant?: "default" | "outline" | "secondary" | "ghost" | "link" | "destructive"
  size?: "default" | "sm" | "lg" | "icon"
}

export function AddToCartButton({
  product,
  quantity = 1,
  className,
  variant = "default",
  size = "default",
}: AddToCartButtonProps) {
  const [isAdding, setIsAdding] = useState(false)
  const [isAdded, setIsAdded] = useState(false)
  const { addToCart } = useCart()

  const handleAddToCart = async () => {
    if (product.stock_quantity === 0) return

    setIsAdding(true)
    try {
      await addToCart(product, quantity)
      setIsAdded(true)
      setTimeout(() => setIsAdded(false), 2000)
    } catch (error) {
      console.error("Failed to add to cart:", error)
    } finally {
      setIsAdding(false)
    }
  }

  if (product.stock_quantity === 0) {
    return (
      <Button variant={variant} size={size} className={cn(className)} disabled>
        Out of Stock
      </Button>
    )
  }

  return (
    <Button variant={variant} size={size} className={cn(className)} onClick={handleAddToCart} disabled={isAdding}>
      {isAdding ? (
        <>
          <Loader2 className="h-4 w-4 mr-2 animate-spin" />
          Adding...
        </>
      ) : isAdded ? (
        <>
          <Check className="h-4 w-4 mr-2" />
          Added!
        </>
      ) : (
        <>
          <ShoppingCart className="h-4 w-4 mr-2" />
          Add to Cart
        </>
      )}
    </Button>
  )
}
