import { useShop } from '@/app/providers/ShopProvider'
import { orderStatuses } from '@/features/orders/services/order.service'
import type { Order,OrderItem } from '@/features/orders/types'
import { Photo,Status } from '@/shared/components'
import { downloadText,money } from '@/shared/utils/format'
import { DownloadOutlined } from '@ant-design/icons'
import { Button,Descriptions,Modal,Steps,Table,Typography } from 'antd'
export function InvoiceButton({order:o}:{order:Order}){const {product}=useShop();return <Button icon={<DownloadOutlined/>} onClick={()=>downloadText('Hoa-don-'+o.id+'.txt',['MỘC LIVING – HÓA ĐƠN DEMO','Mã: '+o.id,'Khách: '+o.name,'Ngày: '+o.date,...o.items.map(r=>(r.name||product(r.id)?.name||'Sản phẩm')+' x'+r.qty+' '+money(r.price*r.qty)),'Giảm: '+money(o.discount||0),'Tổng: '+money(o.total)].join('\n'))}>Tải hóa đơn</Button>}
export default function OrderDetail({order,onClose}:{order?:Order;onClose:()=>void}){
 const {product}=useShop();if(!order)return null;const step=orderStatuses.slice(0,6).indexOf(order.status)
 return <Modal title={'Đơn hàng #'+order.id} open onCancel={onClose} width={780} footer={[<InvoiceButton key="invoice" order={order}/>,<Button key="close" type="primary" onClick={onClose}>Đóng</Button>]}>
 <Descriptions bordered size="small" column={2} items={[{key:'1',label:'Trạng thái',children:<Status value={order.status}/>},{key:'2',label:'Ngày đặt',children:order.date},{key:'3',label:'Người nhận',children:order.name},{key:'4',label:'Thanh toán',children:order.method},{key:'5',label:'Địa chỉ',span:2,children:order.address},{key:'6',label:'Lắp đặt',children:order.install?'Có':'Không'},{key:'7',label:'Hóa đơn',children:order.invoice?'Có':'Không'}]}/>
 {step>=0&&<Steps size="small" responsive current={step} items={orderStatuses.slice(0,6).map(title=>({title}))} style={{margin:'25px 0'}}/>}
 <Table<OrderItem> size="small" rowKey={r=>r.id+'-'+r.color} pagination={false} dataSource={order.items} columns={[{title:'Sản phẩm',render:(_,r)=><div className="table-product"><Photo img={r.img??product(r.id)?.img??0}/><div>{r.name||product(r.id)?.name||'Sản phẩm đã xóa'}<br/><Typography.Text type="secondary">{r.color}</Typography.Text></div></div>},{title:'SL',dataIndex:'qty'},{title:'Thành tiền',render:(_,r)=>money(r.price*r.qty)}]}/><div className="sum-row" style={{marginTop:17}}><Typography.Text strong>Tổng cộng</Typography.Text><Typography.Text strong>{money(order.total)}</Typography.Text></div></Modal>
}
