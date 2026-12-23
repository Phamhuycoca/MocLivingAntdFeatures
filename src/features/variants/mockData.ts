import { productSeed } from '@/features/products/mockData'
import type { RecordItem } from '@/shared/types/record.types'
export const variantsSeed: RecordItem[]=productSeed.slice(0,4).map(p=>({id:p.sku,name:p.name,detail:p.color+' / '+p.size,status:'Hoạt động'}))
