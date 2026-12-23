import assert from 'node:assert/strict'
import { seed } from '@/app/store/mockDatabase'
import {
  addCartItem, calculateTotals, canAddCart, canSetQuantity, changeQuantity, hasStock, removeCartItem
} from '@/features/cart/services/cart.service'
import { isValidVoucher } from '@/features/promotions/services/promotion.service'
import { createOrder, commitOrder } from '@/features/checkout/services/checkout.service'
import { updateOrderStatus } from '@/features/orders/services/order.service'
import { loadDatabase, saveDatabase } from '@/app/store/storage'

const db = structuredClone(seed)
const product = db.products[0]
const originalStock = product.stock
assert.equal(db.orders.length, 4)
assert.equal(canAddCart(db, 8, 1), false)
assert.equal(canAddCart(db, product.id, 1), true)
addCartItem(db, product.id, 1, product.color)
assert.equal(canSetQuantity(db, db.cart[0], originalStock + 1), false)
changeQuantity(db, db.cart[0], 2)
assert.equal(calculateTotals(db).subtotal, product.price * 2)
changeQuantity(db, db.cart[0], 1)
assert.equal(isValidVoucher(db, 'WELCOME10'), true)
assert.equal(isValidVoucher(db, 'INVALID'), false)
db.voucher = 'WELCOME10'
assert.equal(calculateTotals(db).discount, 500000)
assert.equal(hasStock(db), true)
const form = { name: 'Khách thử nghiệm', email: 'mock@example.test', phone: '0100000000', city: 'Hà Nội', address: 'Địa chỉ mẫu', method: 'COD' }
const order = createOrder(db, form, calculateTotals(db))
commitOrder(db, order, form)
assert.equal(db.orders[0].id, order.id)
assert.equal(db.cart.length, 0)
assert.equal(db.myOrders[0], order.id)
assert.equal(db.products[0].stock, originalStock - 1)
assert.equal(db.voucher, '')
assert.equal(db.modules.customers[0].name, form.name)
assert.equal(updateOrderStatus(db, order.id, 'Đang giao hàng'), true)
assert.equal(updateOrderStatus(db, order.id, 'Đã hủy'), true)
assert.equal(db.products[0].stock, originalStock)
assert.equal(updateOrderStatus(db, order.id, 'Đã hủy'), true)
assert.equal(db.products[0].stock, originalStock)
assert.equal(updateOrderStatus(db, order.id, 'Đã xác nhận'), false)
addCartItem(db, product.id, 1, product.color)
removeCartItem(db, db.cart[0])
assert.equal(db.cart.length, 0)
const browserStorage = new Map<string, string>()
Object.defineProperty(globalThis, 'localStorage', { value: {getItem: (key: string) => browserStorage.get(key) ?? null, setItem: (key: string, value: string) => browserStorage.set(key,value)}})
saveDatabase(db)
assert.ok(browserStorage.has('moc-living-antd-v2'))
assert.deepEqual(loadDatabase(), JSON.parse(JSON.stringify(db)))
console.log('PASS: cart, voucher, checkout, stock, order cancellation, shared mock data and localStorage')
