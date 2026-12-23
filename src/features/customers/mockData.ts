import { orderSeed } from '@/features/orders/mockData'
import type { RecordItem } from '@/shared/types/record.types'
export const customersSeed: RecordItem[]=orderSeed.map((o,i)=>({id:'KH-10'+i,name:o.name,detail:o.address,status:'Hoạt động'}))
