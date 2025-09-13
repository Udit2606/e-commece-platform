"use client"

import React, { createContext, useContext, useState, useCallback, useEffect } from 'react'
import { mockProducts } from '@/lib/mock-data'
import type { Product } from '@/lib/types'

interface SearchContextType {
  searchQuery: string
  setSearchQuery: (query: string) => void
  filteredProducts: Product[]
  searchProducts: (query: string) => void
  clearSearch: () => void
  allProducts: Product[]
}

const SearchContext = createContext<SearchContextType | undefined>(undefined)

export function SearchProvider({ children }: { children: React.ReactNode }) {
  const [searchQuery, setSearchQuery] = useState('')
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([])

  const searchProducts = useCallback((query: string) => {
    if (!query.trim()) {
      setFilteredProducts([])
      return
    }

    const filtered = mockProducts.filter(product =>
      product.name.toLowerCase().includes(query.toLowerCase()) ||
      (product.description && product.description.toLowerCase().includes(query.toLowerCase())) ||
      product.category.toLowerCase().includes(query.toLowerCase())
    )
    
    setFilteredProducts(filtered)
  }, [])

  const clearSearch = useCallback(() => {
    setSearchQuery('')
    setFilteredProducts([])
  }, [])

  const handleSetSearchQuery = useCallback((query: string) => {
    setSearchQuery(query)
    if (query.trim()) {
      searchProducts(query)
    } else {
      setFilteredProducts([])
    }
  }, [searchProducts])

  return (
    <SearchContext.Provider
      value={{
        searchQuery,
        setSearchQuery: handleSetSearchQuery,
        filteredProducts,
        searchProducts,
        clearSearch,
        allProducts: mockProducts,
      }}
    >
      {children}
    </SearchContext.Provider>
  )
}

export function useSearch() {
  const context = useContext(SearchContext)
  if (context === undefined) {
    throw new Error('useSearch must be used within a SearchProvider')
  }
  return context
}
