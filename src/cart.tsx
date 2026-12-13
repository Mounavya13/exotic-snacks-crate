import { createContext, useContext, useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { productsBySlug } from './data/catalog'

type Line = { slug: string; quantity: number }
type Cart = {
  lines: Line[]
  count: number
  add: (slug: string, quantity: number, limit: number) => void
  update: (slug: string, quantity: number, limit: number) => void
  remove: (slug: string) => void
  message: string
}

const CartContext = createContext<Cart | null>(null)
const storageKey = 'exotic-snacks-cart-v1'

function readCart(value: string | null): Line[] {
  try {
    const decoded: unknown = JSON.parse(value ?? '[]')
    if (!Array.isArray(decoded)) return []
    const entries = new Map<string, number>()
    for (const line of decoded) {
      if (typeof line?.slug === 'string' && /^[a-z0-9-]+$/.test(line.slug) &&
          Number.isInteger(line.quantity) && line.quantity > 0) {
        const product = productsBySlug.get(line.slug)
        if (product && product.stock > 0) entries.set(line.slug, Math.min(line.quantity, product.stock))
      }
    }
    return Array.from(entries, ([slug, quantity]) => ({ slug, quantity }))
  } catch { return [] }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<Line[]>([])
  const [loaded, setLoaded] = useState(false)
  const [message, setMessage] = useState('')

  useEffect(() => {
    try { setLines(readCart(localStorage.getItem(storageKey))) } catch { /* In-memory cart is still usable. */ }
    setLoaded(true)
    const onStorage = (event: StorageEvent) => {
      if (event.key === storageKey) setLines(readCart(event.newValue))
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  function change(slug: string, amount: number, limit: number, increment = false) {
    setLines((current) => {
      const prior = current.find((line) => line.slug === slug)?.quantity ?? 0
      const quantity = Math.max(0, Math.min(limit, Math.trunc(increment ? prior + amount : amount)))
      if (quantity === prior) return current
      return quantity === 0
        ? current.filter((line) => line.slug !== slug)
        : prior > 0
          ? current.map((line) => line.slug === slug ? { slug, quantity } : line)
          : [...current, { slug, quantity }]
    })
  }

  useEffect(() => {
    if (!loaded) return
    try {
      const next = JSON.stringify(lines)
      if (localStorage.getItem(storageKey) !== next) localStorage.setItem(storageKey, next)
    } catch { /* In-memory cart is still usable. */ }
  }, [lines, loaded])

  return <CartContext.Provider value={{
    lines,
    count: lines.reduce((sum, line) => sum + line.quantity, 0),
    add: (slug, quantity, limit) => { change(slug, quantity, limit, true); setMessage('Item added to your cart.') },
    update: (slug, quantity, limit) => { change(slug, quantity, limit); setMessage('Cart updated.') },
    remove: (slug) => { change(slug, 0, 0); setMessage('Item removed from your cart.') },
    message,
  }}>{children}</CartContext.Provider>
}

export function useCart() {
  const cart = useContext(CartContext)
  if (!cart) throw new Error('CartProvider is required.')
  return cart
}
