"use client"

import type React from "react"
import { createContext, useContext, useReducer, useEffect } from "react"
import type { CartItem, Product } from "@/lib/types"

interface CartState {
  items: (CartItem & { product: Product })[]
  isLoading: boolean
  total: number
}

type CartAction =
  | { type: "SET_LOADING"; payload: boolean }
  | { type: "SET_ITEMS"; payload: (CartItem & { product: Product })[] }
  | { type: "ADD_ITEM"; payload: CartItem & { product: Product } }
  | { type: "UPDATE_ITEM"; payload: { id: string; quantity: number } }
  | { type: "REMOVE_ITEM"; payload: string }
  | { type: "CLEAR_CART" }

const cartReducer = (state: CartState, action: CartAction): CartState => {
  switch (action.type) {
    case "SET_LOADING":
      return { ...state, isLoading: action.payload }
    case "SET_ITEMS":
      const total = action.payload.reduce((sum, item) => sum + item.product.price * item.quantity, 0)
      return { ...state, items: action.payload, total }
    case "ADD_ITEM":
      const existingItem = state.items.find((item) => item.product_id === action.payload.product_id)
      if (existingItem) {
        const updatedItems = state.items.map((item) =>
          item.product_id === action.payload.product_id
            ? { ...item, quantity: item.quantity + action.payload.quantity }
            : item,
        )
        const newTotal = updatedItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0)
        return { ...state, items: updatedItems, total: newTotal }
      } else {
        const newItems = [...state.items, action.payload]
        const newTotal = newItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0)
        return { ...state, items: newItems, total: newTotal }
      }
    case "UPDATE_ITEM":
      const updatedItems = state.items.map((item) =>
        item.id === action.payload.id ? { ...item, quantity: action.payload.quantity } : item,
      )
      const updatedTotal = updatedItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0)
      return { ...state, items: updatedItems, total: updatedTotal }
    case "REMOVE_ITEM":
      const filteredItems = state.items.filter((item) => item.id !== action.payload)
      const filteredTotal = filteredItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0)
      return { ...state, items: filteredItems, total: filteredTotal }
    case "CLEAR_CART":
      return { ...state, items: [], total: 0 }
    default:
      return state
  }
}

interface CartContextType {
  state: CartState
  addToCart: (product: Product, quantity?: number) => Promise<void>
  updateQuantity: (itemId: string, quantity: number) => Promise<void>
  removeFromCart: (itemId: string) => Promise<void>
  clearCart: () => Promise<void>
  fetchCart: () => Promise<void>
}

const CartContext = createContext<CartContextType | undefined>(undefined)

// Helper functions for localStorage
const CART_STORAGE_KEY = "mittal_jewellers_cart"

const saveCartToStorage = (items: (CartItem & { product: Product })[]) => {
  if (typeof window !== "undefined") {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items))
  }
}

const loadCartFromStorage = (): (CartItem & { product: Product })[] => {
  if (typeof window === "undefined") return []
  
  try {
    const stored = localStorage.getItem(CART_STORAGE_KEY)
    return stored ? JSON.parse(stored) : []
  } catch (error) {
    console.error("Error loading cart from storage:", error)
    return []
  }
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, {
    items: [],
    isLoading: false,
    total: 0,
  })

  const fetchCart = async () => {
    try {
      dispatch({ type: "SET_LOADING", payload: true })
      const cartItems = loadCartFromStorage()
      dispatch({ type: "SET_ITEMS", payload: cartItems })
    } catch (error) {
      console.error("Error fetching cart:", error)
    } finally {
      dispatch({ type: "SET_LOADING", payload: false })
    }
  }

  const addToCart = async (product: Product, quantity = 1) => {
    try {
      dispatch({ type: "SET_LOADING", payload: true })
      
      const existingItem = state.items.find((item) => item.product_id === product.id)
      
      if (existingItem) {
        // Update existing item
        const updatedQuantity = existingItem.quantity + quantity
        dispatch({ type: "UPDATE_ITEM", payload: { id: existingItem.id, quantity: updatedQuantity } })
      } else {
        // Add new item
        const newItem: CartItem & { product: Product } = {
          id: `cart_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
          product_id: product.id,
          user_id: 'mock_user',
          quantity,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
          product,
        }
        dispatch({ type: "ADD_ITEM", payload: newItem })
      }
    } catch (error) {
      console.error("Error adding to cart:", error)
    } finally {
      dispatch({ type: "SET_LOADING", payload: false })
    }
  }

  const updateQuantity = async (itemId: string, quantity: number) => {
    try {
      if (quantity <= 0) {
        await removeFromCart(itemId)
        return
      }

      dispatch({ type: "UPDATE_ITEM", payload: { id: itemId, quantity } })
    } catch (error) {
      console.error("Error updating quantity:", error)
    }
  }

  const removeFromCart = async (itemId: string) => {
    try {
      dispatch({ type: "REMOVE_ITEM", payload: itemId })
    } catch (error) {
      console.error("Error removing from cart:", error)
    }
  }

  const clearCart = async () => {
    try {
      dispatch({ type: "CLEAR_CART" })
    } catch (error) {
      console.error("Error clearing cart:", error)
    }
  }

  useEffect(() => {
    fetchCart()
  }, [])

  // Save to localStorage whenever items change
  useEffect(() => {
    if (state.items.length >= 0) {
      saveCartToStorage(state.items)
    }
  }, [state.items])

  return (
    <CartContext.Provider
      value={{
        state,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        fetchCart,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider")
  }
  return context
}