import { useShop } from '@/app/providers/ShopProvider'
import OrderSummary from '@/features/cart/components/OrderSummary'
import { Quantity } from '@/features/cart/components/Quantity'
import type { CartItem } from '@/features/cart/types'
import { EmptyAction,PageHeader,Photo } from '@/shared/components'
import { money } from '@/shared/utils/format'
import { DeleteOutlined } from '@ant-design/icons'
import { Button,Card,Table,Typography } from 'antd'
import { Link } from 'react-router-dom'
const { Text } = Typography
export default function Cart(){
 const {db,product,setQuantity,removeCart}=useShop()
 return <div className="wrap page-content"><PageHeader title="Giỏ hàng" desc="Kiểm tra lựa chọn trước khi đặt hàng."/>
 {db.cart.length?<div className="split"><Card title={'Sản phẩm trong giỏ hàng ('+db.cart.length+')'}><Table<CartItem> rowKey={r=>r.id+'-'+r.color} dataSource={db.cart} pagination={false} scroll={{x:600}} columns={[
 {title:'Sản phẩm',render:(_,r)=>{const p=product(r.id)!;return <div className="table-product"><Photo img={p.img}/><div><Link to={'/products/'+p.id}><Text strong>{p.name}</Text></Link><br/><Text type="secondary">{r.color} · {p.size}</Text><br/><Text>{money(p.price)}</Text></div></div>}},
 {title:'Số lượng',render:(_,r)=><Quantity value={r.qty} max={product(r.id)?.stock||1} onChange={n=>setQuantity(r,n)}/>},
 {title:'Tổng',render:(_,r)=><Text strong>{money((product(r.id)?.price||0)*r.qty)}</Text>},
 {title:'',render:(_,r)=><Button type="text" danger icon={<DeleteOutlined/>} aria-label="Xóa sản phẩm" onClick={()=>removeCart(r)}/>}]}/><Link to="/products"><Button style={{marginTop:20}}>Tiếp tục mua sắm</Button></Link></Card><OrderSummary/></div>:<EmptyAction description="Giỏ hàng đang trống" to="/products" label="Mua sắm ngay"/>}
 </div>
}
