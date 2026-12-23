import type { Profile } from '@/features/account/types'
import type { Address } from '@/features/addresses/types'
import type { CartItem } from '@/features/cart/types'
import type { StockLog } from '@/features/inventory/types'
import type { Order,OrderItem } from '@/features/orders/types'
import type { Product } from '@/features/products/types'
import type { RecordItem } from '@/shared/types/record.types'

export interface Database {products:Product[];orders:Order[];cart:CartItem[];wishes:number[];viewed:number[];addresses:Address[];profile:Profile;modules:Record<string,RecordItem[]>;voucher:string;myOrders:string[];stockLogs:StockLog[]}
