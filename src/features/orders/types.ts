import type { CartItem } from '@/features/cart/types';
export interface OrderItem extends CartItem {price:number; name?:string; img?:number}
export interface Order {id:string; name:string; date:string; status:string; method:string; total:number; items:OrderItem[]; address:string; email?:string; phone?:string; note?:string; install?:boolean; invoice?:boolean; adminNote?:string; discount?:number; ship?:number; paymentStatus?:string}
