export interface CartItem {id:number; qty:number; color:string; price?:number}

export interface Totals {
  subtotal: number
  discount: number
  ship: number
  total: number
}
