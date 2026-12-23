import type { Database } from '@/app/store/database.types'
import { seed } from '@/app/store/mockDatabase'
import { productSeed } from '@/features/products/mockData'
import { loadDatabase,saveDatabase } from '@/app/store/storage'
import type { Profile } from '@/features/account/types'
import { audit } from '@/features/audit/services/audit.service'
import { addCartItem,calculateTotals,canAddCart,canSetQuantity,changeQuantity,hasStock,removeCartItem } from '@/features/cart/services/cart.service'
import type { CartItem,Totals } from '@/features/cart/types'
import { commitOrder,createOrder } from '@/features/checkout/services/checkout.service'
import type { CheckoutForm } from '@/features/checkout/types'
import { updateOrderStatus } from '@/features/orders/services/order.service'
import type { Order } from '@/features/orders/types'
import type { Product } from '@/features/products/types'
import { isValidVoucher } from '@/features/promotions/services/promotion.service'
import type { RecordItem } from '@/shared/types/record.types'
import { App } from 'antd'
import { createContext,useContext,useEffect,useMemo,useState,type ReactNode } from 'react'
interface Shop {
 db:Database; update:(fn:(draft:Database)=>void)=>void; product:(id:number)=>Product|undefined; totals:Totals;
 addCart:(id:number,qty?:number,color?:string)=>boolean; setQuantity:(item:CartItem,qty:number)=>void; removeCart:(item:CartItem)=>void;
 toggleWish:(id:number)=>void; viewProduct:(id:number)=>void; applyVoucher:(code:string)=>boolean; clearVoucher:()=>void;
 placeOrder:(form:CheckoutForm)=>Order|undefined; setOrderStatus:(id:string,status:string,note?:string)=>boolean;
 setProfile:(profile:Profile)=>void; addRecord:(key:string,record:RecordItem)=>void; reset:()=>void; audit:(draft:Database,detail:string)=>void
}
const ShopContext=createContext<Shop|null>(null)
export function ShopProvider({children}:{children:ReactNode}) {
 const [db,setDb]=useState<Database>(loadDatabase)
 const {message}=App.useApp()
 useEffect(()=>{try{saveDatabase(db)}catch{message.error('Không thể lưu dữ liệu trình duyệt.')}},[db,message])
 const update=(fn:(draft:Database)=>void)=>setDb(prev=>{const next=structuredClone(prev);fn(next);return next})
 const product=(id:number)=>db.products.find(p=>p.id===id)||productSeed.find(p=>p.id===id)
 const totals=useMemo(()=>calculateTotals(db),[db.cart,db.products,db.voucher,db.modules.promotions])
 const addCart=(id:number,qty=1,color?:string)=>{
  const p=db.products.find(x=>x.id===id)
  if(!p||!canAddCart(db,id,qty)){message.warning('Số lượng vượt quá tồn kho.');return false}
  update(d=>addCartItem(d,id,qty,color||p.color))
  message.success('Đã thêm '+p.name+' vào giỏ hàng')
  return true
 }
 const setQuantity=(item:CartItem,qty:number)=>{
  if(!canSetQuantity(db,item,qty)){message.warning('Số lượng không hợp lệ.');return}
  update(d=>changeQuantity(d,item,qty))
 }
 const removeCart=(item:CartItem)=>update(d=>removeCartItem(d,item))
 const toggleWish=(id:number)=>update(d=>{d.wishes=d.wishes.includes(id)?d.wishes.filter(i=>i!==id):[id,...d.wishes]})
 const viewProduct=(id:number)=>update(d=>{d.viewed=[id,...d.viewed.filter(x=>x!==id)].slice(0,20)})
 const applyVoucher=(code:string)=>{const c=code.toUpperCase().trim();if(!isValidVoucher(db,c)){message.error('Mã ưu đãi không hợp lệ.');return false}update(d=>{d.voucher=c});message.success('Đã áp dụng '+c);return true}
 const clearVoucher=()=>update(d=>{d.voucher=''})
 const placeOrder=(f:CheckoutForm)=>{
  if(!db.cart.length){message.warning('Giỏ hàng đang trống');return}
  if(!hasStock(db)){message.error('Tồn kho đã thay đổi, vui lòng kiểm tra lại.');return}
  const o=createOrder(db,f,totals)
  update(d=>commitOrder(d,o,f))
  return o
 }
 const setOrderStatus=(id:string,status:string,note?:string)=>{
  const old=db.orders.find(x=>x.id===id);if(!old)return false
  if(old.status==='Đã hủy'&&status!=='Đã hủy'){message.warning('Không thể mở lại đơn đã hủy.');return false}
  update(d=>{updateOrderStatus(d,id,status,note)})
  message.success('Đã cập nhật đơn hàng')
  return true
 }
 return <ShopContext.Provider value={{db,update,product,totals,addCart,setQuantity,removeCart,toggleWish,viewProduct,applyVoucher,clearVoucher,placeOrder,setOrderStatus,setProfile:p=>update(d=>{d.profile=p}),addRecord:(key,record)=>update(d=>{d.modules[key].unshift(record)}),reset:()=>{setDb(structuredClone(seed));message.success('Đã khôi phục dữ liệu mẫu')},audit}}>{children}</ShopContext.Provider>
}
export function useShop(){const ctx=useContext(ShopContext);if(!ctx)throw new Error('Missing ShopProvider');return ctx}
