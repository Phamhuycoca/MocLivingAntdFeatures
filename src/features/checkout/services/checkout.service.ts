import type { Database } from '@/app/store/database.types'
import type { Totals } from '@/features/cart/types'
import type { Order } from '@/features/orders/types'
import { dateNow,makeId } from '@/shared/utils/format'
import type { CheckoutForm } from '../types'

export function createOrder(db: Database, f: CheckoutForm, totals: Totals): Order {
  return {
    id: makeId('ML'), name: f.name, date: dateNow(), status: 'Chờ xác nhận',
    method: f.method, total: totals.total, discount: totals.discount, ship: totals.ship,
    items: db.cart.map(r => {
      const p = db.products.find(x => x.id === r.id)!
      return {...r, price: p.price, name: p.name, img: p.img}
    }),
    address: f.address + ', ' + f.city, email: f.email, phone: f.phone,
    note: f.note, install: f.install, invoice: f.invoice, paymentStatus: 'Chờ thanh toán'
  }
}

// Update the mock database as a single transaction after stock validation.
export function commitOrder(db: Database, order: Order, f: CheckoutForm) {
  db.cart.forEach(r => {
    const p = db.products.find(x => x.id === r.id)!
    p.stock -= r.qty
  })
  db.orders.unshift(order)
  db.myOrders.unshift(order.id)
  db.cart = []
  db.voucher = ''
  db.profile = { name: f.name, email: f.email, phone: f.phone }
  if (!db.modules.customers.some(x => x.detail.includes(f.email))) {
    db.modules.customers.unshift({
      id: makeId('KH'), name: f.name, detail: f.email + ' • ' + f.phone, status: 'Hoạt động'
    })
  }
}
