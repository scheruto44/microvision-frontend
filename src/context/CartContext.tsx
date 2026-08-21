import { createContext, useContext, useState, useEffect, ReactNode } from "react"

export interface CartItem {
  id: string
  slug: string
  name: string
  image: string
  categoryId: string
  quantity: number
  price: number
  inventory_quantity: number
}

interface CartContextType {
  items: CartItem[]
  addToCart: (item: Omit<CartItem, "quantity">, quantity?: number) => void
  removeFromCart: (id: string) => void
  updateQuantity: (id: string, quantity: number) => void
  clearCart: () => void
  cartCount: number
  isInCart: (id: string) => boolean
}

const CartContext = createContext<CartContextType | undefined>(undefined)

const STORAGE_KEY = "microvision_cart"

function loadCart(): CartItem[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    return stored ? JSON.parse(stored) : []
  } catch {
    return []
  }
}

function saveCart(items: CartItem[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(loadCart)

  useEffect(() => {
    saveCart(items)
  }, [items])

  const addToCart = (item: Omit<CartItem, "quantity">, quantity = 1) => {
    // If no inventory, do not add
    if (item.inventory_quantity <= 0) return

    setItems((prev) => {
      const existing = prev.find((i) => i.id === item.id)
      if (existing) {
        // Limit quantity to inventory
        const newQuantity = Math.min(existing.quantity + quantity, item.inventory_quantity)
        return prev.map((i) =>
          i.id === item.id ? { ...i, quantity: newQuantity } : i
        )
      }
      return [...prev, { ...item, quantity: Math.min(quantity, item.inventory_quantity) }]
    })
  }

  const removeFromCart = (id: string) => {
    setItems((prev) => prev.filter((i) => i.id !== id))
  }

  const updateQuantity = (id: string, quantity: number) => {
    if (quantity < 1) {
      removeFromCart(id)
      return
    }
    setItems((prev) =>
      prev.map((i) => {
        if (i.id === id) {
           return { ...i, quantity: Math.min(quantity, i.inventory_quantity) }
        }
        return i
      })
    )
  }

  const clearCart = () => setItems([])

  const cartCount = items.reduce((sum, i) => sum + i.quantity, 0)

  const isInCart = (id: string) => items.some((i) => i.id === id)

  return (
    <CartContext.Provider
      value={{ items, addToCart, removeFromCart, updateQuantity, clearCart, cartCount, isInCart }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error("useCart must be used within a CartProvider")
  return ctx
}
