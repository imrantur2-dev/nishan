import { createContext, type ReactNode, useContext, useEffect, useMemo, useState } from 'react'
import type { Product } from '@/data/catalog'
import { useProducts } from '@/data/sheet'

export interface Line { product: Product; ml: number; price: number; qty: number }
const KEY = 'nishan-cart'

function useCartState() {
  const catalog = useProducts()
  const [items, setItems] = useState<Record<string, number>>(() => {
    try {
      return JSON.parse(localStorage.getItem(KEY) ?? '{}')
    } catch {
      return {}
    }
  })
  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(items))
    } catch {
      /* приватный режим: корзина живёт до закрытия вкладки */
    }
  }, [items])

  return useMemo(() => {
    const lines: Line[] = Object.entries(items).flatMap(([key, qty]) => {
      const [id, ml] = key.split('@')
      const product = catalog.find((p) => p.id === id)
      const volume = product?.volumes.find((v) => v.ml === Number(ml))
      return product && volume && !product.soldOut ? [{ product, ml: volume.ml, price: volume.price, qty }] : []
    })
    return {
      lines,
      count: lines.reduce((s, l) => s + l.qty, 0),
      total: lines.reduce((s, l) => s + l.qty * l.price, 0),
      qty: (id: string, ml: number) => items[`${id}@${ml}`] ?? 0,
      change: (id: string, ml: number, by: number) => {
        const key = `${id}@${ml}`
        setItems((all) => {
          const next = Math.min(99, (all[key] ?? 0) + by)
          if (next > 0) return { ...all, [key]: next }
          const { [key]: _, ...rest } = all
          return rest
        })
      },
      clear: () => setItems({}),
    }
  }, [items, catalog])
}

const Ctx = createContext<ReturnType<typeof useCartState> | null>(null)
export const CartProvider = ({ children }: { children: ReactNode }) => <Ctx value={useCartState()}>{children}</Ctx>
export function useCart() {
  const c = useContext(Ctx)
  if (!c) throw new Error('useCart вне CartProvider')
  return c
}
