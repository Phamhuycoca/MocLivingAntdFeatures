import { useShop } from '@/app/providers/ShopProvider'
import type { StockLog } from '@/features/inventory/types'
import type { Product } from '@/features/products/types'
import { PageHeader,Photo,Status } from '@/shared/components'
import { opts,pagination,required,Toolbar } from '@/shared/components/admin/ManagementControls'
import { dateNow,match } from '@/shared/utils/format'
import { InboxOutlined } from '@ant-design/icons'
import { App,Button,Card,Col,Form,Input,InputNumber,Modal,Row,Select,Statistic,Table,Typography } from 'antd'
import { useState } from 'react'
const { Text } = Typography
export default function InventoryPage(){
 const {db,update,audit}=useShop();const {message}=App.useApp();const [query,setQuery]=useState('');const [edit,setEdit]=useState<Product>();const [form]=Form.useForm()
 const save=(v:{type:string;qty:number;note:string})=>{if(!edit)return;const p=db.products.find(x=>x.id===edit.id)!;if(v.type==='Xuất kho'&&v.qty>p.stock){message.error('Số lượng vượt tồn kho');return}update(d=>{const target=d.products.find(x=>x.id===p.id)!;const old=target.stock;target.stock=v.type==='Nhập kho'?old+v.qty:v.type==='Xuất kho'?old-v.qty:v.qty;d.stockLogs.unshift({name:target.name,type:v.type,qty:v.qty,old,new:target.stock,date:dateNow(),note:v.note});audit(d,v.type+' '+p.sku+' ('+v.qty+')')});setEdit(undefined);message.success('Đã cập nhật tồn kho')}
 return <><PageHeader title="Quản lý kho" desc="Theo dõi nhập kho, xuất kho, kiểm kê và tồn kho."/><Row gutter={[16,16]} style={{marginBottom:20}}>{[['Tổng tồn kho',db.products.reduce((s,p)=>s+p.stock,0)],['Tồn kho thấp',db.products.filter(p=>p.stock>0&&p.stock<10).length],['Hết hàng',db.products.filter(p=>!p.stock).length]].map(([title,value])=><Col key={title} xs={24} md={8}><Card><Statistic title={title} value={value}/></Card></Col>)}</Row>
 <Card><Toolbar query={query} setQuery={setQuery}/><Table<Product> rowKey="id" dataSource={db.products.filter(p=>match(p,query))} pagination={pagination} columns={[{title:'Sản phẩm',render:(_,p)=><div className="table-product"><Photo img={p.img}/><div><Text strong>{p.name}</Text><br/><Text type="secondary">{p.sku}</Text></div></div>},{title:'Tồn kho',dataIndex:'stock'},{title:'Tình trạng',render:(_,p)=><Status value={p.stock===0?'Hết hàng':p.stock<10?'Chờ nhập kho':'Còn hàng'}/>},{title:'Thao tác',render:(_,p)=><Button icon={<InboxOutlined/>} onClick={()=>{setEdit(p);form.setFieldsValue({type:'Nhập kho',qty:1,note:''})}}>Điều chỉnh</Button>}]}/></Card>
 <Card title="Lịch sử nhập xuất" className="admin-card"><Table<StockLog> rowKey={(_,i)=>String(i)} dataSource={db.stockLogs} scroll={{x:650}} pagination={pagination} columns={['name','type','qty','old','new','date','note'].map((dataIndex,i)=>({dataIndex,title:['Sản phẩm','Giao dịch','Số lượng','Trước','Sau','Ngày','Ghi chú'][i]}))}/></Card>
 <Modal title={'Điều chỉnh tồn kho · '+edit?.name} open={!!edit} onCancel={()=>setEdit(undefined)} okText="Xác nhận" cancelText="Hủy" onOk={()=>form.submit()} forceRender><p>Tồn hiện tại: {edit?.stock}</p><Form form={form} layout="vertical" onFinish={save}><Form.Item label="Loại giao dịch" name="type" rules={required}><Select options={opts(['Nhập kho','Xuất kho','Kiểm kê'])}/></Form.Item><Form.Item name="qty" label="Số lượng" rules={required}><InputNumber min={0} precision={0} style={{width:'100%'}}/></Form.Item><Form.Item name="note" label="Ghi chú" rules={required}><Input.TextArea rows={3}/></Form.Item></Form></Modal>
 </>
}
