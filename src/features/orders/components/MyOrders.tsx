import { useShop } from '@/app/providers/ShopProvider'
import OrderDetail from '@/features/orders/components/OrderDetail'
import type { Order } from '@/features/orders/types'
import { Photo,Status } from '@/shared/components'
import { makeId,money } from '@/shared/utils/format'
import { Button,Card,Empty,Form,Input,List,Modal,Popconfirm,Space,Typography } from 'antd'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
const { Text, Title } = Typography
export default function MyOrders(){
const {db,product,setOrderStatus,addCart,addRecord}=useShop();const navigate=useNavigate();const [order,setOrder]=useState<Order>();const [returnId,setReturnId]=useState<string>();

 const orderCard=(o:Order)=><Card key={o.id} size="small" style={{marginBottom:14}} title={<Space><strong>#{o.id}</strong><Text type="secondary">{o.date}</Text></Space>} extra={<Status value={o.status}/>}>
  <List dataSource={o.items} renderItem={r=><List.Item><div className="table-product"><Photo img={r.img??product(r.id)?.img??0}/><div><Text strong>{r.name||product(r.id)?.name}</Text><br/><Text type="secondary">{r.color} · SL {r.qty}</Text></div></div><Text strong>{money(r.price*r.qty)}</Text></List.Item>}/>
  <div className="order-footer"><Text strong>Tổng: {money(o.total)}</Text><Space wrap><Button onClick={()=>setOrder(o)}>Chi tiết</Button>{o.status==='Chờ xác nhận'&&<Popconfirm title="Bạn muốn hủy đơn này?" onConfirm={()=>setOrderStatus(o.id,'Đã hủy')}><Button danger>Hủy đơn</Button></Popconfirm>}{o.status==='Hoàn thành'&&<Button onClick={()=>setReturnId(o.id)}>Đổi trả</Button>}<Button type="primary" onClick={()=>{let ok=false;o.items.forEach(r=>{ok=addCart(r.id,r.qty,r.color)||ok});if(ok)navigate('/cart')}}>Mua lại</Button></Space></div></Card>

return <>{<><Title level={4}>Đơn hàng của tôi</Title>{db.myOrders.length?db.orders.filter(o=>db.myOrders.includes(o.id)).map(orderCard):<Empty description="Chưa có đơn hàng của bạn"/>}<Title level={5} style={{marginTop:24}}>Đơn hàng mẫu để trải nghiệm</Title>{db.orders.filter(o=>!db.myOrders.includes(o.id)).slice(0,2).map(orderCard)}</>} <OrderDetail order={order&&db.orders.find(o=>o.id===order.id)} onClose={()=>setOrder(undefined)}/>
 <Modal title="Yêu cầu đổi trả" open={!!returnId} onCancel={()=>setReturnId(undefined)} footer={null} destroyOnClose><Form layout="vertical" onFinish={v=>{if(returnId){setOrderStatus(returnId,'Đổi trả');addRecord('warranties',{id:makeId('DT'),name:returnId,detail:v.reason,status:'Chờ xử lý',mine:true})}setReturnId(undefined)}}><Form.Item name="reason" label="Lý do" rules={[{required:true}]}><Input.TextArea rows={4}/></Form.Item><Button type="primary" htmlType="submit">Gửi yêu cầu</Button></Form></Modal>
</>
}
