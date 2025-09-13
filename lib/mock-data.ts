import type { Product, Category } from './types'

export const mockCategories: Category[] = [
  { id: '1', name: 'Gold Jewelry', description: 'Traditional and modern gold jewelry pieces', created_at: '2023-01-01T00:00:00Z' },
  { id: '2', name: 'Silver Jewelry', description: 'Elegant silver ornaments and accessories', created_at: '2023-01-01T00:00:00Z' },
  { id: '3', name: 'Diamond Jewelry', description: 'Sparkling diamond rings, earrings, and necklaces', created_at: '2023-01-01T00:00:00Z' }
]

export const mockProducts: Product[] = [
  // Gold Jewelry
  { id: '1', name: '22K Gold Necklace Set', description: 'Traditional Indian gold necklace with matching earrings and bangles', price: 225000, image_url: '/necklace.jpg', category: 'Gold Jewelry', stock_quantity: 8, featured: true, created_at: '2023-01-01T00:00:00Z', updated_at: '2023-01-01T00:00:00Z' },
  { id: '11', name: 'Gold Nose Ring', description: 'Traditional Indian gold nose ring with intricate design', price: 25000, image_url: '/nosering.webp', category: 'Gold Jewelry', stock_quantity: 18, featured: false, created_at: '2023-01-01T00:00:00Z', updated_at: '2023-01-01T00:00:00Z' },
  { id: '15', name: 'Emerald Gold Ring', description: 'Beautiful emerald stone ring with 22K gold setting', price: 55000, image_url: '/Emerald.webp', category: 'Gold Jewelry', stock_quantity: 6, featured: true, created_at: '2023-01-01T00:00:00Z', updated_at: '2023-01-01T00:00:00Z' },
  { id: '18', name: 'Gold Kamarband', description: 'Elegant gold waist chain with traditional design', price: 68000, image_url: '/kamarband.webp', category: 'Gold Jewelry', stock_quantity: 9, featured: false, created_at: '2023-01-01T00:00:00Z', updated_at: '2023-01-01T00:00:00Z' },
  { id: '26', name: 'Gold Armlet Set', description: 'Beautiful gold armlets with traditional patterns', price: 65000, image_url: '/armset.webp', category: 'Gold Jewelry', stock_quantity: 11, featured: false, created_at: '2023-01-01T00:00:00Z', updated_at: '2023-01-01T00:00:00Z' },
  { id: '34', name: 'Gold Mangalsutra', description: 'Traditional gold mangalsutra with black beads and gold chain', price: 52000, image_url: '/mangalsutra.webp', category: 'Gold Jewelry', stock_quantity: 10, featured: true, created_at: '2023-01-01T00:00:00Z', updated_at: '2023-01-01T00:00:00Z' },

  // Silver Jewelry
  { id: '4', name: 'Silver Anklet Set', description: 'Traditional silver anklets with bells and intricate design', price: 3500, image_url: '/silver_anklet.webp', category: 'Silver Jewelry', stock_quantity: 25, featured: false, created_at: '2023-01-01T00:00:00Z', updated_at: '2023-01-01T00:00:00Z' },
  { id: '10', name: 'Silver Pendant Set', description: 'Sterling silver pendant with chain and matching earrings', price: 4800, image_url: '/silver_pendent.avif', category: 'Silver Jewelry', stock_quantity: 30, featured: false, created_at: '2023-01-01T00:00:00Z', updated_at: '2023-01-01T00:00:00Z' },
  { id: '17', name: 'Silver Mangalsutra', description: 'Traditional silver mangalsutra with black beads', price: 6500, image_url: '/silver_mangalsutra.jpg', category: 'Silver Jewelry', stock_quantity: 15, featured: false, created_at: '2023-01-01T00:00:00Z', updated_at: '2023-01-01T00:00:00Z' },
  { id: '25', name: 'Silver Toe Rings', description: 'Traditional silver toe rings with intricate design', price: 1200, image_url: '/toering.webp', category: 'Silver Jewelry', stock_quantity: 40, featured: false, created_at: '2023-01-01T00:00:00Z', updated_at: '2023-01-01T00:00:00Z' },
  { id: '33', name: 'Silver Choker Set', description: 'Elegant silver choker with matching earrings', price: 4200, image_url: '/chokar-set.webp', category: 'Silver Jewelry', stock_quantity: 35, featured: false, created_at: '2023-01-01T00:00:00Z', updated_at: '2023-01-01T00:00:00Z' },

  // Diamond Jewelry
  { id: '2', name: 'Diamond Engagement Ring', description: '1-carat solitaire diamond ring with 18K gold setting', price: 150000, image_url: '/diamond_engagement_ring.webp', category: 'Diamond Jewelry', stock_quantity: 5, featured: true, created_at: '2023-01-01T00:00:00Z', updated_at: '2023-01-01T00:00:00Z' },
  { id: '9', name: 'Diamond Tennis Bracelet', description: 'Elegant diamond tennis bracelet with 18K gold', price: 120000, image_url: '/tennis-bracelet.jpeg', category: 'Diamond Jewelry', stock_quantity: 7, featured: false, created_at: '2023-01-01T00:00:00Z', updated_at: '2023-01-01T00:00:00Z' },
  { id: '16', name: 'Ruby Diamond Earrings', description: 'Stunning ruby and diamond drop earrings with 18K gold', price: 140000, image_url: '/ruby-dimaond-earring.webp', category: 'Diamond Jewelry', stock_quantity: 8, featured: true, created_at: '2023-01-01T00:00:00Z', updated_at: '2023-01-01T00:00:00Z' },
  { id: '19', name: 'Diamond Pendant Set', description: 'Luxurious diamond pendant with chain and earrings', price: 220000, image_url: '/diamond-pendent.jpg', category: 'Diamond Jewelry', stock_quantity: 4, featured: true, created_at: '2023-01-01T00:00:00Z', updated_at: '2023-01-01T00:00:00Z' },
  { id: '27', name: 'Diamond Nose Pin', description: 'Elegant diamond nose pin with 18K gold', price: 30000, image_url: '/diamond-nosepin.webp', category: 'Diamond Jewelry', stock_quantity: 20, featured: false, created_at: '2023-01-01T00:00:00Z', updated_at: '2023-01-01T00:00:00Z' }
]