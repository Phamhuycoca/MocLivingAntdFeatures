import type { Order } from '@/features/orders/types'
import { downloadText } from '@/shared/utils/format'
export const exportOrders=(orders:Order[])=>downloadText('moc-living-bao-cao.csv','\ufeffMã đơn,Khách hàng,Ngày,Tổng tiền,Trạng thái\n'+orders.map(o=>[o.id,o.name,o.date,o.total,o.status].map(x=>'"'+String(x).replace(/"/g,'""')+'"').join(',')).join('\n'),'text/csv;charset=utf-8')
