import type { Database } from '@/app/store/database.types'
import { voucherDiscount } from '@/features/promotions/services/promotion.service'
import type { CartItem,Totals } from '../types'

// These functions work with mock data. They can be replaced by API calls later.
export function calculateTotals(db: Database): Totals {
  const subtotal = db.cart.reduce((sum, r) => sum + (db.products.find(p => p.id === r.id)?.price || 0) * r.qty, 0)
  const discount = voucherDiscount(db, subtotal)
  const ship = subtotal > 0 && subtotal < 5000000 ? 150000 : 0
  return { subtotal, discount, ship, total: subtotal - discount + ship }
}

export function canAddCart(db: Database, id: number, qty: number) {
  const p = db.products.find(x => x.id === id)
  const used = db.cart.filter(x => x.id === id).reduce((s, x) => s + x.qty, 0)
  return p && qty >= 1 && used + qty <= p.stock
}

export function addCartItem(db: Database, id: number, qty: number, color: string) {
  const item = db.cart.find(x => x.id === id && x.color === color)
  if (item) item.qty += qty
  else db.cart.push({ id, qty, color })
}

export function canSetQuantity(db: Database, item: CartItem, qty: number) {
  const p = db.products.find(x => x.id === item.id)
  const other = db.cart.filter(x => x.id === item.id && x.color !== item.color).reduce((s, x) => s + x.qty, 0)
  return p && qty >= 1 && qty + other <= p.stock
}

export function changeQuantity(db: Database, item: CartItem, qty: number) {
  const row = db.cart.find(x => x.id === item.id && x.color === item.color)
  if (row) row.qty = qty
}

export function removeCartItem(db: Database, item: CartItem) {
  db.cart = db.cart.filter(x => x.id !== item.id || x.color !== item.color)
}

export function hasStock(db: Database) {
  return [...new Set(db.cart.map(x => x.id))].every(id => {
    const p = db.products.find(x => x.id === id)
    return p && p.stock >= db.cart.filter(x => x.id === id).reduce((n, x) => n + x.qty, 0)
  })
}
