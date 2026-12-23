import type { Profile } from '@/features/account/types'

export type CheckoutForm = Profile & {
  city: string
  address: string
  method: string
  note?: string
  install?: boolean
  invoice?: boolean
}
