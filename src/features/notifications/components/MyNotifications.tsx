import { useShop } from '@/app/providers/ShopProvider'
import { BellOutlined } from '@ant-design/icons'
import { Avatar,List,Typography } from 'antd'
const { Title } = Typography
export default function MyNotifications(){
const {db}=useShop();

return <>{<><Title level={4}>Thông báo</Title><List dataSource={[{name:'Chào mừng đến Mộc Living!',detail:'Dùng WELCOME10 cho đơn đầu tiên.'},...db.orders.filter(o=>db.myOrders.includes(o.id)).map(o=>({name:'Đơn '+o.id,detail:'Trạng thái: '+o.status}))]} renderItem={r=><List.Item><List.Item.Meta avatar={<Avatar icon={<BellOutlined/>}/>} title={r.name} description={r.detail}/></List.Item>}/></>}</>
}
