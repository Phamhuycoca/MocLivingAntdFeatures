import { adminNames } from '@/app/navigation/adminMenu'
import { useShop } from '@/app/providers/ShopProvider'
import OrderDetail from '@/features/orders/components/OrderDetail'
import { orderStatuses } from '@/features/orders/services/order.service'
import type { Order } from '@/features/orders/types'
import { exportOrders } from '@/features/reports/services/exportOrders'
import { PageHeader,Status } from '@/shared/components'
import { IconAction,opts,pagination,required,Toolbar } from '@/shared/components/admin/ManagementControls'
import { match,money } from '@/shared/utils/format'
import { DownloadOutlined,EditOutlined,EyeOutlined } from '@ant-design/icons'
import { App,Button,Card,Form,Input,Modal,Select,Space,Table,Typography } from 'antd'
import { useState } from 'react'
const { Text } = Typography
export default function OrderManagementPage({mode='orders'}:{mode?:'orders'|'payments'|'shipping'}){
 const {db,setOrderStatus,update,audit}=useShop();const {message}=App.useApp();const [query,setQuery]=useState('');const [status,setStatus]=useState('');const [detail,setDetail]=useState<string>();const [edit,setEdit]=useState<Order>();const [form]=Form.useForm()
 const paymentStatuses=['Chờ thanh toán','Đã thanh toán','Hoàn tiền','Đã hủy']
 const payState=(o:Order)=>o.paymentStatus||(o.status==='Hoàn thành'?'Đã thanh toán':o.status==='Đã hủy'?'Đã hủy':'Chờ thanh toán')
 const show=(o:Order)=>{setEdit(o);form.setFieldsValue({status:mode==='payments'?payState(o):o.status,note:o.adminNote})}
 const save=(v:{status:string;note?:string})=>{if(!edit)return;if(mode==='payments'){update(d=>{const o=d.orders.find(x=>x.id===edit.id)!;o.paymentStatus=v.status;o.adminNote=v.note;audit(d,'Thanh toán '+o.id+' → '+v.status)});message.success('Đã cập nhật thanh toán')}else if(!setOrderStatus(edit.id,v.status,v.note))return;setEdit(undefined)}
 const os=db.orders.filter(o=>match(o,query)&&(!status||(mode==='payments'?payState(o):o.status)===status))
 const columns=[{title:'Mã đơn',render:(_:unknown,o:Order)=><Text strong>#{o.id}</Text>},{title:'Khách hàng',dataIndex:'name'},...(mode==='shipping'?[{title:'Địa chỉ',dataIndex:'address'},{title:'Dịch vụ',render:(_:unknown,o:Order)=>o.install?'Giao hàng + lắp đặt':'Giao hàng'}]:mode==='payments'?[{title:'Phương thức',dataIndex:'method'},{title:'Số tiền',render:(_:unknown,o:Order)=>money(o.total)}]:[{title:'Ngày đặt',dataIndex:'date'},{title:'Tổng tiền',render:(_:unknown,o:Order)=>money(o.total)},{title:'Thanh toán',dataIndex:'method'}]),{title:'Trạng thái',render:(_:unknown,o:Order)=><Status value={mode==='payments'?payState(o):o.status}/>},{title:'Thao tác',render:(_:unknown,o:Order)=><Space><IconAction title="Xem chi tiết" icon={<EyeOutlined/>} onClick={()=>setDetail(o.id)}/><IconAction title="Cập nhật trạng thái" icon={<EditOutlined/>} onClick={()=>show(o)}/></Space>}]
 return <><PageHeader title={mode==='orders'?'Quản lý đơn hàng':adminNames[mode]} desc={mode==='payments'?'Quản lý trạng thái giao dịch mô phỏng.':mode==='shipping'?'Theo dõi địa chỉ giao hàng và tiến độ lắp đặt.':'Xem, xử lý và cập nhật trạng thái đơn hàng.'} extra={<Button icon={<DownloadOutlined/>} onClick={()=>exportOrders(os)}>Xuất danh sách</Button>}/>
 <Card><Toolbar query={query} setQuery={setQuery} status={status} setStatus={setStatus} statuses={mode==='payments'?paymentStatuses:orderStatuses}/><Table<Order> rowKey="id" dataSource={os} columns={columns} pagination={pagination} scroll={{x:750}}/></Card>
 <OrderDetail order={db.orders.find(o=>o.id===detail)} onClose={()=>setDetail(undefined)}/>
 <Modal open={!!edit} onCancel={()=>setEdit(undefined)} title={'Cập nhật #'+edit?.id} onOk={()=>form.submit()} okText="Lưu thay đổi" cancelText="Hủy" forceRender><Form form={form} layout="vertical" onFinish={save}><Form.Item name="status" label="Trạng thái" rules={required}><Select options={opts(mode==='payments'?paymentStatuses:orderStatuses)}/></Form.Item><Form.Item name="note" label="Ghi chú quản trị"><Input.TextArea rows={4}/></Form.Item></Form></Modal></>
}
