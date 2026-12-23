import { useShop } from '@/app/providers/ShopProvider'
import { money } from '@/shared/utils/format'
import { Button,Card,Divider,Input,Space,Tag,Typography } from 'antd'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
const { Text } = Typography
export default function OrderSummary({checkout=false}:{checkout?:boolean}){
 const {db,totals,applyVoucher,clearVoucher}=useShop();const [code,setCode]=useState(db.voucher);const nav=useNavigate()
 return <Card title="Tóm tắt đơn hàng" className="order-summary">
  <div className="sum-row"><Text>Tạm tính</Text><Text strong>{money(totals.subtotal)}</Text></div><div className="sum-row"><Text>Phí giao hàng</Text><Text strong>{totals.ship?money(totals.ship):'Miễn phí'}</Text></div><div className="sum-row"><Text>Giảm giá</Text><Text strong>- {money(totals.discount)}</Text></div>
  <Divider/><div className="sum-row total"><Text strong>Tổng cộng</Text><Text strong>{money(totals.total)}</Text></div>
  <Space.Compact block style={{margin:'20px 0 8px'}}><Input placeholder="Mã ưu đãi" value={code} onChange={e=>setCode(e.target.value)} onPressEnter={()=>applyVoucher(code)}/><Button onClick={()=>applyVoucher(code)}>Áp dụng</Button></Space.Compact>
  {db.voucher?<Tag closable onClose={()=>{clearVoucher();setCode('')}}>{db.voucher}</Tag>:<Text type="secondary" style={{fontSize:12}}>Thử WELCOME10 hoặc MOC100</Text>}
  <Button type="primary" block size="large" style={{marginTop:20}} {...(checkout?{htmlType:'submit',form:'checkoutForm'}:{onClick:()=>nav('/checkout')})}>{checkout?'Xác nhận đặt hàng':'Tiến hành thanh toán'}</Button>
 </Card>
}
