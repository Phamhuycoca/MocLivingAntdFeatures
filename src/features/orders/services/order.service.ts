import type { Database } from '@/app/store/database.types'
import { audit } from '@/features/audit/services/audit.service'

export const orderStatuses = ['Chờ xác nhận', 'Đã xác nhận', 'Đang chuẩn bị', 'Đang giao hàng', 'Đang lắp đặt', 'Hoàn thành', 'Đã hủy', 'Đổi trả']

export function updateOrderStatus(db: Database, id: string, status: string, note?: string) {
  const o = db.orders.find(x => x.id === id)
  if (!o || (o.status === 'Đã hủy' && status !== 'Đã hủy')) return false
  if (o.status !== 'Đã hủy' && status === 'Đã hủy') {
    o.items.forEach(r => {
      const p = db.products.find(x => x.id === r.id)
      if (p) p.stock += r.qty
    })
    o.paymentStatus = 'Đã hủy'
  }
  o.status = status
  o.adminNote = note
  audit(db, 'Cập nhật đơn ' + id + ' → ' + status)
  return true
}
