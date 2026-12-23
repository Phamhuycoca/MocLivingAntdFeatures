import { attributesSeed } from '@/features/attributes/mockData'
import { auditSeed } from '@/features/audit/mockData'
import { brandsSeed } from '@/features/brands/mockData'
import { categorySeed } from '@/features/categories/mockData'
import { contentSeed } from '@/features/content/mockData'
import { customersSeed } from '@/features/customers/mockData'
import { designsSeed } from '@/features/designs/mockData'
import { notificationsSeed } from '@/features/notifications/mockData'
import { orderSeed } from '@/features/orders/mockData'
import { productSeed } from '@/features/products/mockData'
import { projectsSeed } from '@/features/projects/mockData'
import { promotionsSeed } from '@/features/promotions/mockData'
import { reviewsSeed } from '@/features/reviews/mockData'
import { rolesSeed } from '@/features/roles/mockData'
import { suppliersSeed } from '@/features/suppliers/mockData'
import { usersSeed } from '@/features/users/mockData'
import { variantsSeed } from '@/features/variants/mockData'
import { warrantiesSeed } from '@/features/warranties/mockData'
import type { Database } from './database.types'

const genericSeeds = {
  categories: categorySeed,
  attributes: attributesSeed,
  variants: variantsSeed,
  brands: brandsSeed,
  suppliers: suppliersSeed,
  customers: customersSeed,
  users: usersSeed,
  roles: rolesSeed,
  promotions: promotionsSeed,
  reviews: reviewsSeed,
  designs: designsSeed,
  projects: projectsSeed,
  warranties: warrantiesSeed,
  content: contentSeed,
  notifications: notificationsSeed,
  audit: auditSeed,
}
export const seed: Database={products:productSeed,orders:orderSeed,cart:[],wishes:[],viewed:[],addresses:[],profile:{name:'Khách hàng',email:'',phone:''},modules:genericSeeds,voucher:'',myOrders:[],stockLogs:[]};
