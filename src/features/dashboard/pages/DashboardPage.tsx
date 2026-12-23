import { useShop } from '@/app/providers/ShopProvider'
import OrderDetail from '@/features/orders/components/OrderDetail'
import type { Order } from '@/features/orders/types'
import type { Product } from '@/features/products/types'
import RevenueCharts from '@/features/reports/components/RevenueCharts'
import { exportOrders } from '@/features/reports/services/exportOrders'
import { PageHeader,Photo,Status } from '@/shared/components'
import { dateNow,money } from '@/shared/utils/format'
import { DollarOutlined,DownloadOutlined,PlusOutlined,ShoppingCartOutlined,ShoppingOutlined,TeamOutlined } from '@ant-design/icons'
import { Button,Card,Col,Row,Space,Statistic,Table,Typography } from 'antd'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
const { Text } = Typography
export default function Dashboard({reports=false}:{reports?:boolean}){
 const {db}=useShop();const nav=useNavigate();const [order,setOrder]=useState<Order>();const total=db.orders.filter(o=>!['Đã hủy','Đổi trả'].includes(o.status)).reduce((s,o)=>s+o.total,0)
 const kpis=[{title:'Doanh thu đơn hàng',value:money(total),icon:<DollarOutlined/>,note:'Tổng các đơn không hủy',color:'green'},{title:'Tổng đơn hàng',value:db.orders.length,icon:<ShoppingCartOutlined/>,note:db.orders.filter(o=>o.status==='Chờ xác nhận').length+' đơn chờ xác nhận',color:'blue'},{title:'Sản phẩm',value:db.products.length,icon:<ShoppingOutlined/>,note:db.products.filter(p=>p.stock<10).length+' sản phẩm tồn thấp',color:'gold'},{title:'Khách hàng',value:db.modules.customers.length,icon:<TeamOutlined/>,note:'Dữ liệu khách hàng mẫu',color:'purple'}]
 return <><PageHeader title={reports?'Báo cáo thống kê':'Tổng quan kinh doanh'} desc={reports?'Theo dõi doanh thu, chi phí và tồn kho.':'Theo dõi hoạt động của Mộc Living · '+dateNow()} extra={<Space wrap><Button icon={<DownloadOutlined/>} onClick={()=>exportOrders(db.orders)}>Xuất báo cáo</Button>{!reports&&<Button type="primary" icon={<PlusOutlined/>} onClick={()=>nav('/admin/products?new=1')}>Thêm sản phẩm</Button>}</Space>}/>
 <Row gutter={[18,18]} className="kpi-row">{kpis.map(k=><Col xs={12} xl={6} key={k.title}><Card className="kpi-card"><div className="kpi-head"><Text type="secondary">{k.title}</Text><span className={'kpi-icon '+k.color}>{k.icon}</span></div><Statistic value={k.value} valueStyle={{fontSize:24,fontWeight:650}}/><Text type="secondary" className="kpi-note">{k.note}</Text></Card></Col>)}</Row>
 <RevenueCharts/>
 <Card title={reports?'Báo cáo đơn hàng':'Đơn hàng gần đây'} extra={!reports&&<Button onClick={()=>nav('/admin/orders')}>Xem tất cả</Button>} className="admin-card"><Table<Order> rowKey="id" pagination={reports?{pageSize:8}:false} dataSource={reports?db.orders:db.orders.slice(0,5)} scroll={{x:790}} columns={[{title:'Mã đơn',render:(_,r)=><Button type="link" onClick={()=>setOrder(r)}>#{r.id}</Button>},{title:'Khách hàng',dataIndex:'name'},{title:'Ngày đặt',dataIndex:'date'},{title:'Tổng tiền',render:(_,r)=><Text strong>{money(r.total)}</Text>},{title:'Thanh toán',dataIndex:'method'},{title:'Trạng thái',render:(_,r)=><Status value={r.status}/>}]}/></Card>
 <Card title="Sản phẩm cần bổ sung tồn kho" extra={<Button onClick={()=>nav('/admin/inventory')}>Quản lý kho</Button>} className="admin-card"><Table<Product> rowKey="id" dataSource={db.products.filter(p=>p.stock<10)} pagination={false} columns={[{title:'Sản phẩm',render:(_,r)=><div className="table-product"><Photo img={r.img}/><div>{r.name}<br/><Text type="secondary">{r.sku}</Text></div></div>},{title:'Tồn kho',dataIndex:'stock'},{title:'Tình trạng',render:(_,r)=><Status value={r.stock===0?'Hết hàng':'Chờ nhập kho'}/>}]}/></Card>
 <OrderDetail order={order} onClose={()=>setOrder(undefined)}/></>
}
