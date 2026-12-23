import type { Database } from '@/app/store/database.types'

export function isValidVoucher(db: Database, code: string) {
  return ['WELCOME10', 'MOC100'].includes(code) &&
    db.modules.promotions.some(r => r.id === code && r.status === 'Hoạt động')
}

export function voucherDiscount(db: Database, subtotal: number) {
  if (!isValidVoucher(db, db.voucher)) return 0
  return db.voucher === 'WELCOME10'
    ? Math.min(subtotal * .1, 500000)
    : Math.min(subtotal, 100000)
}
